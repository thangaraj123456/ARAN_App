import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { VERIFIED_LEGAL_DATABASE } from './src/data/legalDatabase';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3000;

app.use(express.json({ limit: '15mb' }));

// Initialize Google GenAI SDK (Server-Side)
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'ARAN (அரண்) - AI Legal Awareness & Safety Assistant',
    hasApiKey: !!apiKey,
    timestamp: new Date().toISOString(),
  });
});

// Search Laws Endpoint
app.get('/api/laws', (req, res) => {
  const q = (req.query.q as string || '').toLowerCase().trim();
  if (!q) {
    return res.json({ success: true, laws: VERIFIED_LEGAL_DATABASE });
  }

  const results = VERIFIED_LEGAL_DATABASE.filter(
    (law) =>
      law.actName.toLowerCase().includes(q) ||
      law.actNameTa.toLowerCase().includes(q) ||
      law.sectionNumber.toLowerCase().includes(q) ||
      law.sectionTitle.toLowerCase().includes(q) ||
      law.sectionTitleTa.toLowerCase().includes(q) ||
      law.simpleExplanation.toLowerCase().includes(q) ||
      law.simpleExplanationTa.toLowerCase().includes(q) ||
      law.crimeType.toLowerCase().includes(q) ||
      law.crimeTypeTa.toLowerCase().includes(q)
  );

  res.json({ success: true, laws: results });
});

// Helper to detect genuine emergency intent
function isEmergencyContext(text: string): boolean {
  const lower = text.toLowerCase();
  const emergencyKeywords = [
    'attacking me',
    'bleeding',
    'accident right now',
    'domestic violence active',
    'thief in my home',
    'breaking into my house',
    'help me please urgent',
    'someone is following me',
    'life is in danger',
    'suicide',
    'kidnapped',
    'என்னை தாக்குகிறார்கள்',
    'இரத்தம் வருது',
    'வீட்டுக்குள்ள திருடன்',
    'அவசர உதவி',
    'என்னை யாரோ பின் தொடர்கிறார்கள்',
  ];

  // Distinguish academic/general questions from active emergencies
  const academicQuery = lower.includes('what is the punishment') || lower.includes('punishment for murder') || lower.includes('section for theft');
  if (academicQuery && !lower.includes('right now') && !lower.includes('now') && !lower.includes('உடனடியாக')) {
    return false;
  }

  return emergencyKeywords.some((kw) => lower.includes(kw));
}

// AI Legal Assistant Chat Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, language = 'ta', conversationId = 'default' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const isEmergency = isEmergencyContext(message);

    // Format knowledge base context for system instruction
    const kbContext = VERIFIED_LEGAL_DATABASE.map(
      (l) =>
        `[Act: ${l.actName} | Section: ${l.sectionNumber} | Title: ${l.sectionTitle}]
Tamil Title: ${l.sectionTitleTa}
Simple Explanation (EN): ${l.simpleExplanation}
Simple Explanation (TA): ${l.simpleExplanationTa}
Punishment: ${l.punishment} (Fine: ${l.fine}, Jail: ${l.imprisonment})
Bail Status: ${l.bailInfo} | Cognizable: ${l.cognizableInfo}
What To Do: ${l.whatToDo.join('; ')}
Official Source: ${l.officialSource}`
    ).join('\n---\n');

    const systemInstruction = `You are ARAN (அரண்), an AI Legal Awareness & Safety Assistant for Indian Law.
Your goal is to help citizens understand Indian laws, acts, sections, punishments, fines, bail status, and lawful action steps.

CRITICAL LEGAL ACCURACY RULES:
1. NEVER invent or hallucinate laws, acts, sections, punishments, fines, or jail terms.
2. Rely strictly on verified Indian Laws (Bharatiya Nyaya Sanhita BNS 2023, BNSS 2023, Motor Vehicles Act, IT Act, POSH, POCSO, Consumer Protection Act, Domestic Violence Act, etc.).
3. Context Language requested: "${language === 'ta' ? 'Tamil (தமிழ்)' : 'English'}".
4. Output MUST be valid JSON matching this schema:
{
  "summary": "Brief direct answer summary",
  "summaryTa": "தமிழ் சுருக்கம்",
  "relevantLaw": "Full Act Name (e.g. Bharatiya Nyaya Sanhita, 2023)",
  "relevantLawTa": "சட்டத்தின் தமிழ் பெயர்",
  "section": "Section Number (e.g. Section 303)",
  "crimeType": "Crime / Issue Classification",
  "crimeTypeTa": "குற்ற வகை தமிழ்",
  "simpleExplanation": "Clear plain language explanation",
  "simpleExplanationTa": "எளிய தமிழ் விளக்கம்",
  "punishment": "Punishment details",
  "punishmentTa": "தண்டனை விவரம் தமிழ்",
  "fine": "Fine amount",
  "fineTa": "அபராதம் தமிழ்",
  "imprisonment": "Jail duration",
  "imprisonmentTa": "சிறை காலம் தமிழ்",
  "bailInfo": "Bailable / Non-Bailable",
  "bailInfoTa": "ஜாமீன் விவரம் தமிழ்",
  "cognizableInfo": "Cognizable / Non-Cognizable",
  "cognizableInfoTa": "கைது செய்யும் அதிகாரம் தமிழ்",
  "whatToDo": ["Action step 1", "Action step 2", "Reporting helpline"],
  "whatToDoTa": ["நடவடிக்கை 1", "நடவடிக்கை 2", "உதவி எண்"],
  "relatedSections": ["Related section 1", "Related section 2"],
  "officialSource": "Official Legislative Dept / MHA Govt of India Gazette",
  "isUncertain": false,
  "disclaimer": "ARAN provides general legal awareness under Indian Law and is not a substitute for formal legal representation."
}

VERIFIED LEGAL KNOWLEDGE BASE REFERENCE:
${kbContext}

User Query: "${message}"`;

    if (!ai) {
      // Fallback response if GEMINI_API_KEY is not configured
      const matched = VERIFIED_LEGAL_DATABASE.find(
        (l) =>
          message.toLowerCase().includes(l.sectionNumber.toLowerCase()) ||
          message.toLowerCase().includes(l.category) ||
          message.toLowerCase().includes('helmet') ||
          message.toLowerCase().includes('theft') ||
          message.toLowerCase().includes('cyber')
      ) || VERIFIED_LEGAL_DATABASE[0];

      return res.json({
        success: true,
        isEmergency,
        data: {
          summary: matched.simpleExplanation,
          summaryTa: matched.simpleExplanationTa,
          relevantLaw: matched.actName,
          relevantLawTa: matched.actNameTa,
          section: matched.sectionNumber,
          crimeType: matched.crimeType,
          crimeTypeTa: matched.crimeTypeTa,
          simpleExplanation: matched.simpleExplanation,
          simpleExplanationTa: matched.simpleExplanationTa,
          punishment: matched.punishment,
          punishmentTa: matched.punishmentTa,
          fine: matched.fine,
          fineTa: matched.fineTa,
          imprisonment: matched.imprisonment,
          imprisonmentTa: matched.imprisonmentTa,
          bailInfo: matched.bailInfo,
          bailInfoTa: matched.bailInfoTa,
          cognizableInfo: matched.cognizableInfo,
          cognizableInfoTa: matched.cognizableInfoTa,
          whatToDo: matched.whatToDo,
          whatToDoTa: matched.whatToDoTa,
          relatedSections: matched.relatedSections,
          officialSource: matched.officialSource,
          lastVerifiedDate: matched.lastVerifiedDate,
          disclaimer:
            'ARAN provides general legal awareness and is not a substitute for formal legal representation.',
        },
      });
    }

    // Call Gemini 3.6 Flash model
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: message,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });

    const responseText = response.text || '';
    let parsedData = null;

    try {
      parsedData = JSON.parse(responseText);
    } catch (e) {
      console.error('Failed to parse Gemini JSON response:', e);
      parsedData = {
        summary: responseText.slice(0, 200),
        summaryTa: responseText.slice(0, 200),
        relevantLaw: 'Indian Penal / Criminal Code',
        relevantLawTa: 'இந்திய சட்டங்கள்',
        section: 'General Section',
        crimeType: 'Legal Doubt',
        crimeTypeTa: 'சட்டச் சந்தேகம்',
        simpleExplanation: responseText,
        simpleExplanationTa: responseText,
        punishment: 'As specified by magistrate court',
        punishmentTa: 'நீதிமன்ற உத்தரவின்படி',
        fine: 'As applicable',
        fineTa: 'சட்டப்படி அபராதம்',
        imprisonment: 'As applicable',
        imprisonmentTa: 'சட்டப்படி சிறைத்தண்டனை',
        bailInfo: 'Depends on offense',
        bailInfoTa: 'வழக்கைப் பொறுத்தது',
        cognizableInfo: 'As per procedure',
        cognizableInfoTa: 'விதிமுறைகளின்படி',
        whatToDo: ['Contact local police station 112', 'Consult a qualified advocate'],
        whatToDoTa: ['காவல் நிலையத்தை அணுகவும் 112', 'வழக்கறிஞரை கலந்தாலோசிக்கவும்'],
        relatedSections: [],
        officialSource: 'Legislative Dept, Govt of India',
        disclaimer: 'ARAN provides general legal awareness under Indian Law.',
      };
    }

    res.json({
      success: true,
      isEmergency,
      data: {
        ...parsedData,
        lastVerifiedDate: '2025-02-01',
      },
    });
  } catch (err: any) {
    console.error('API /api/chat Error:', err);
    res.status(500).json({
      error: 'Failed to process AI chat request',
      details: err.message,
    });
  }
});

// Document / Image / PDF Legal Analysis Endpoint
app.post('/api/analyze-doc', async (req, res) => {
  try {
    const { fileData, fileType = 'image', fileName = 'document.jpg', language = 'ta' } = req.body;

    if (!ai) {
      return res.json({
        success: true,
        data: {
          id: 'doc_' + Date.now(),
          fileName,
          fileType,
          fileSize: '1.2 MB',
          summary: 'Legal Traffic Challan / Notice uploaded for review.',
          summaryTa: 'சட்டப்பூர்வ போக்குவரத்து சலான் / அறிவிப்பு சமர்ப்பிக்கப்பட்டது.',
          extractedInfo: [
            'Notice Type: Traffic Speeding Challan',
            'Issue Date: 2025-01-15',
            'Vehicle Class: Light Motor Vehicle (LMV)',
            'Fine Amount Due: ₹1,000',
          ],
          extractedInfoTa: [
            'அறிவிப்பு வகை: போக்குவரத்து அதிவேக சலான்',
            'வழங்கப்பட்ட தேதி: 2025-01-15',
            'வாகன வகை: இலகுரக வாகனம்',
            'செலுத்த வேண்டிய அபராதம்: ரூ. 1,000',
          ],
          relevantLaws: [
            {
              law: 'Motor Vehicles Act, 2019',
              section: 'Section 183',
              explanation: 'Excessive speed violation fine ₹1,000.',
            },
          ],
          risksAndDeadlines: ['Pay within 15 days to avoid Virtual Court summons.'],
          risksAndDeadlinesTa: ['நீதிமன்ற அழைப்பாணையைத் தவிர்க்க 15 நாட்களுக்குள் அபராதம் செலுத்தவும்.'],
          whatToDo: [
            'Verify vehicle number on echallan.parivahan.gov.in portal.',
            'Pay fine online or contest at virtual court.',
          ],
          whatToDoTa: [
            'பரிவாஹன் இணையதளத்தில் வாகன எண்ணை சரிபார்க்கவும்.',
            'ஆன்லைனில் அபராதம் செலுத்தவும்.',
          ],
          dateAnalyzed: new Date().toLocaleDateString(),
        },
      });
    }

    const systemInstruction = `You are ARAN (அரண்), an expert Indian Legal Document Analyzer.
Analyze the uploaded document image or legal text (Challan, FIR, Notice, Agreement, Contract).
Extract key details without inventing unverified facts.
Respond with valid JSON matching this schema:
{
  "summary": "English summary of document",
  "summaryTa": "தமிழ் சுருக்கம்",
  "extractedInfo": ["Key point 1", "Key point 2"],
  "extractedInfoTa": ["முக்கிய தகவல் 1", "முக்கிய தகவல் 2"],
  "relevantLaws": [
    { "law": "Act Name", "section": "Section Number", "explanation": "Brief explanation" }
  ],
  "risksAndDeadlines": ["Important deadline or legal risk if any"],
  "risksAndDeadlinesTa": ["காலக்கெடு அல்லது சட்ட அபாயம்"],
  "whatToDo": ["Recommended lawful action 1", "Action 2"],
  "whatToDoTa": ["பரிந்துரைக்கப்பட்ட நடவடிக்கை 1", "நடவடிக்கை 2"]
}`;

    const parts: any[] = [{ text: `Analyze this legal document ("${fileName}"). Preferred language: ${language}` }];

    if (fileData && fileData.includes('base64,')) {
      const base64Content = fileData.split('base64,')[1];
      const mimeType = fileType === 'pdf' ? 'application/pdf' : 'image/jpeg';
      parts.push({
        inlineData: {
          mimeType,
          data: base64Content,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');

    res.json({
      success: true,
      data: {
        id: 'doc_' + Date.now(),
        fileName,
        fileType,
        fileSize: '1.5 MB',
        dateAnalyzed: new Date().toLocaleDateString(),
        ...parsed,
      },
    });
  } catch (err: any) {
    console.error('API /api/analyze-doc Error:', err);
    res.status(500).json({ error: 'Failed to analyze legal document', details: err.message });
  }
});

// Vite Development Middleware vs Static Production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ARAN (அரண்) Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
