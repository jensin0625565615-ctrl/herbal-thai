import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { INITIAL_RECIPES, DEFAULT_CATEGORIES } from './src/data/defaultData';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '20mb' }));

// Central Server Data Store File Path
const DB_FILE_PATH = path.join(process.cwd(), 'data', 'db.json');

// Initialize central database file if missing
function getCentralData() {
  try {
    if (fs.existsSync(DB_FILE_PATH)) {
      const content = fs.readFileSync(DB_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(content);
      if (parsed && Array.isArray(parsed.recipes)) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Error reading central database file:', e);
  }
  
  const initial = {
    recipes: INITIAL_RECIPES,
    categories: DEFAULT_CATEGORIES,
    users: [],
    auditLogs: [],
    deletedRecipeIds: [],
    updatedAt: new Date().toISOString()
  };
  try {
    const dataDir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing initial db.json:', err);
  }
  return initial;
}

function mergeRecipesList(currentList: any[], incomingList: any[], deletedSet: Set<string>): any[] {
  const recipeMap = new Map<string, any>();

  // First add existing server recipes
  if (Array.isArray(currentList)) {
    currentList.forEach((r) => {
      if (r && r.id && !deletedSet.has(r.id)) {
        recipeMap.set(r.id, r);
      }
    });
  }

  // Next merge incoming recipes
  if (Array.isArray(incomingList)) {
    incomingList.forEach((r) => {
      if (r && r.id && !deletedSet.has(r.id)) {
        const existing = recipeMap.get(r.id);
        if (!existing) {
          recipeMap.set(r.id, r);
        } else {
          const existingTime = new Date(existing.updated_at || existing.created_at || 0).getTime();
          const incomingTime = new Date(r.updated_at || r.created_at || 0).getTime();
          if (incomingTime >= existingTime) {
            recipeMap.set(r.id, r);
          }
        }
      }
    });
  }

  return Array.from(recipeMap.values());
}

function saveCentralData(data: { recipes?: any[]; categories?: any[]; users?: any[]; auditLogs?: any[]; deletedRecipeIds?: any[] }) {
  try {
    const dataDir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const current = getCentralData();

    // Merge deleted IDs
    const currentDeleted = new Set<string>(current.deletedRecipeIds || []);
    if (Array.isArray(data.deletedRecipeIds)) {
      data.deletedRecipeIds.forEach((id: string) => currentDeleted.add(id));
    }
    const mergedDeletedIds = Array.from(currentDeleted);

    // Merge recipes list instead of overwriting
    let mergedRecipes = current.recipes || [];
    if (Array.isArray(data.recipes)) {
      mergedRecipes = mergeRecipesList(current.recipes, data.recipes, currentDeleted);
    } else {
      mergedRecipes = mergedRecipes.filter((r: any) => !currentDeleted.has(r?.id));
    }

    const updated = {
      recipes: mergedRecipes,
      categories: Array.isArray(data.categories) && data.categories.length > 0 ? data.categories : current.categories,
      users: Array.isArray(data.users) && data.users.length > 0 ? data.users : current.users,
      auditLogs: Array.isArray(data.auditLogs) && data.auditLogs.length > 0 ? data.auditLogs : current.auditLogs,
      deletedRecipeIds: mergedDeletedIds,
      updatedAt: new Date().toISOString()
    };
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(updated, null, 2), 'utf-8');
    return updated;
  } catch (e) {
    console.error('Failed to write central db.json:', e);
    throw e;
  }
}

// GET /api/store - Retrieve central shared data for all visitors
app.get('/api/store', (req, res) => {
  const data = getCentralData();
  res.json({ success: true, data });
});

// POST /api/store - Save updated recipes & categories to central database
app.post('/api/store', (req, res) => {
  try {
    const { recipes, categories, users, auditLogs, deletedRecipeIds } = req.body;
    const updated = saveCentralData({ recipes, categories, users, auditLogs, deletedRecipeIds });
    res.json({ success: true, data: updated });
  } catch (e: any) {
    res.status(500).json({ success: false, error: e?.message || 'Failed to update store' });
  }
});

// DELETE /api/store/recipe/:id - Explicitly delete recipe by ID
app.delete('/api/store/recipe/:id', (req, res) => {
  try {
    const { id } = req.params;
    const current = getCentralData();
    const currentDeleted = new Set<string>(current.deletedRecipeIds || []);
    currentDeleted.add(id);

    const updatedRecipes = (current.recipes || []).filter((r: any) => r.id !== id);
    const updated = saveCentralData({
      recipes: updatedRecipes,
      deletedRecipeIds: Array.from(currentDeleted)
    });
    res.json({ success: true, data: updated });
  } catch (e: any) {
    res.status(500).json({ success: false, error: e?.message || 'Failed to delete recipe' });
  }
});

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build'
    }
  }
});

// Server API Endpoint: Thai Herbal OCR Analysis
app.post('/api/ocr', async (req, res) => {
  try {
    const { imageBase64, mimeType = 'image/jpeg', documentText, filename = 'document.jpg' } = req.body;

    if (!imageBase64 && !documentText) {
      return res.status(400).json({ error: 'กรุณาระบุภาพ หรือข้อความเอกสารที่ต้องการ OCR' });
    }

    const systemInstruction = `คุณเป็นผู้เชี่ยวชาญการอ่านและวิเคราะห์เอกสารตำรับยาสมุนไพรไทย (Thai Herbal Medicine Document OCR Specialist)
ทำหน้าที่อ่านข้อความภาษาไทย ตัวเลขไทย ตัวเลขอารบิก รายชื่อสมุนไพร ปริมาณ ขนาดรับประทาน สรรพคุณ ข้อห้าม และข้อควรระวัง
แล้วแปลงข้อมูลออกเป็นโครงสร้าง JSON ที่ถูกต้องสมบูรณ์

กฎความปลอดภัยทางการแพทย์ที่สำคัญมาก:
- ถอดความข้อความภาษาไทยอย่างตรงไปตรงมาตามเอกสารต้นฉบับ
- แยกส่วนผสมสมุนไพร ปริมาณ และหน่วยอย่างแม่นยำ
- ห้ามดัดแปลงหรือสุ่มเพิ่มขนาดรับประทาน ปริมาณ หรือสรรพคุณนอกเหนือจากเอกสาร
- หากอ่านส่วนใดไม่ชัดเจน ให้ให้คะแนนความมั่นใจ (confidence) ต่ำลงสำหรับฟิลด์นั้น
- คำนวณคะแนนความมั่นใจรวม (confidence_score: 0-100) และคะแนนระดับฟิลด์`;

    let parts: any[] = [];

    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: cleanBase64
        }
      });
      parts.push({
        text: 'ถอดความและจัดโครงสร้างข้อมูลตำรับยาสมุนไพรไทยจากภาพเอกสารนี้เป็น JSON'
      });
    } else if (documentText) {
      parts.push({
        text: `ถอดความและจัดโครงสร้างข้อมูลตำรับยาสมุนไพรไทยจากข้อความเอกสารนี้เป็น JSON:\n\n${documentText}`
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recipe_name: { type: Type.STRING, description: 'ชื่อตำรับยา' },
            short_description: { type: Type.STRING, description: 'คำอธิบายสรุปตำรับ' },
            category_id: {
              type: Type.STRING,
              description: 'รหัสหมวดหมู่ (cat-digestive | cat-respiratory | cat-pain-relief | cat-fever-cold | cat-skin | cat-tonic | cat-wellness | cat-external | cat-folk | cat-others)'
            },
            ingredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  herb_name: { type: Type.STRING, description: 'ชื่อสมุนไพร' },
                  quantity: { type: Type.STRING, description: 'ตัวเลขปริมาณ' },
                  unit: { type: Type.STRING, description: 'หน่วยวัด' },
                  note: { type: Type.STRING, description: 'หมายเหตุส่วนผสม' }
                },
                required: ['herb_name', 'quantity', 'unit']
              }
            },
            preparation_method: { type: Type.STRING, description: 'วิธีทำ / วิธีปรุงยา' },
            dosage: { type: Type.STRING, description: 'วิธีรับประทาน / ขนาดใช้' },
            benefits: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'สรรพคุณ'
            },
            contraindications: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'ข้อห้ามใช้'
            },
            warnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'ข้อควรระวัง'
            },
            drug_interactions: { type: Type.STRING, description: 'ปฏิกิริยาร่วมกับยาอื่น' },
            special_groups: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'กลุ่มบุคคลที่ควรระมัดระวัง (เด็ก, ผู้สูงอายุ, หญิงตั้งครรภ์, หญิงให้นมบุตร, ผู้มีโรคประจำตัว, ผู้แพ้สมุนไพร, ผู้ใช้ยาประจำ, อื่นๆ)'
            },
            source_name: { type: Type.STRING, description: 'ชื่อแหล่งอ้างอิงเอกสาร' },
            source_note: { type: Type.STRING, description: 'หมายเหตุแหล่งอ้างอิง' },
            raw_extracted_text: { type: Type.STRING, description: 'ข้อความดิบทั้งหมดที่อ่านได้' },
            confidence_score: { type: Type.INTEGER, description: 'คะแนนความมั่นใจรวม 0-100' },
            critical_field_warnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'ข้อความเตือนฟิลด์สำคัญที่ควรรีวิวเป็นพิเศษ'
            }
          },
          required: ['recipe_name', 'ingredients', 'preparation_method', 'dosage', 'confidence_score']
        }
      }
    });

    const resultText = response.text || '{}';
    const parsedData = JSON.parse(resultText);

    res.json({
      success: true,
      data: parsedData,
      ocrEngine: 'Gemini 3.6 Flash Thai Herbal OCR'
    });
  } catch (error: any) {
    console.error('OCR Error:', error);
    res.status(500).json({
      success: false,
      error: error?.message || 'เกิดข้อผิดพลาดขณะประมวลผล OCR'
    });
  }
});

async function startServer() {
  // Vite middleware for development mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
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
    console.log(`🌿 Thai Herbal Knowledge Center Server running on port ${PORT}`);
  });
}

startServer();
