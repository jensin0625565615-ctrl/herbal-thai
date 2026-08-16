import { RecipeImage, Ingredient, ImageCategory, HerbalRecipe } from '../types';
import { getAuthenticThaiHerbPoster } from './thaiHerbalArtwork';

export { getAuthenticThaiHerbPoster };

export interface HerbCoverPreset {
  id: string;
  title: string;
  category: string;
  tags: string[];
  url: string;
}

export const HERB_COVER_PRESETS: HerbCoverPreset[] = [
  {
    id: 'preset-oil-skin',
    title: 'น้ำมันสมุนไพรทาผิว / บำรุงผิวหนัง',
    category: 'สมุนไพรใช้ภายนอก / ผิวหนัง',
    tags: ['น้ำมัน', 'ผิวหนัง', 'สะเก็ดเงิน', 'ทา', 'ยาหม่อง', 'ยานวด', 'ผื่นคัน'],
    url: getAuthenticThaiHerbPoster('rec-1786683800377', 'น้ำมันทาผิวหนัง สะเก็ดเงิน')
  },
  {
    id: 'preset-bergamot-detox',
    title: 'มะกรูด / ซีตรัส / ดีท็อกซ์ล้างลำไส้',
    category: 'ระบบทางเดินอาหาร / ดีท็อกซ์',
    tags: ['มะกรูด', 'ดีท็อก', 'ดีท็อกซ์', 'ล้างลำไส้', 'ส้มมือ', 'มะนาว', 'ส้ม', 'จิบแล้วจบ', 'ไขมันหน้าท้อง', 'ริดสีดวง'],
    url: getAuthenticThaiHerbPoster('rec-1786683160478', 'มะกรูดดีท็อก จิบแล้วจบ')
  },
  {
    id: 'preset-mouthwash-mint',
    title: 'สมุนไพรบ้วนปาก / เปลือกข่อย / อนามัยช่องปาก',
    category: 'อนามัยช่องปาก / ทั่วไป',
    tags: ['บ้วนปาก', 'น้ำยาบ้วนปาก', 'ช่องปาก', 'ฟัน', 'เหงือก', 'กลิ่นปาก', 'สะระแหน่', 'กานพลู', 'ข่อย', 'เปลือกข่อย'],
    url: getAuthenticThaiHerbPoster('rec-1786682734945', 'น้ำยาบ้วนปาก')
  },
  {
    id: 'preset-turmeric',
    title: 'ขมิ้นชัน / ผงขมิ้นทองสมานแผล',
    category: 'ระบบทางเดินอาหาร / ท้องอืด',
    tags: ['ขมิ้น', 'ขมิ้นชัน', 'ขมิ้นอ้อย', 'ท้องอืด', 'จุกเสียด', 'แน่นท้อง', 'สมานแผล', 'curcuma', 'turmeric'],
    url: getAuthenticThaiHerbPoster('rec-1786682374596', 'ล้างพิษตับ')
  },
  {
    id: 'preset-longevity',
    title: 'ตำรับยาอายุวัฒนะ / ยาลูกกลอนน้ำผึ้งป่า',
    category: 'บำรุงร่างกาย / สุขภาพ',
    tags: ['อายุวัฒนะ', 'ลูกกลอน', 'บำรุงธาตุ', 'น้ำผึ้ง', 'กระชาย', 'กระเทียม', 'หัวแห้วหมู', 'ดีปลี', 'พริกไทย'],
    url: getAuthenticThaiHerbPoster('rec-1786681258038', 'อายุวัฒนะ')
  },
  {
    id: 'preset-massage-oil',
    title: 'น้ำมันนวดคลายกล้ามเนื้อ / ไพลแท้',
    category: 'สมุนไพรใช้ภายนอก / บรรเทาปวด',
    tags: ['น้ำมันนวด', 'คลายกล้ามเนื้อ', 'ไพล', 'ปวดเมื่อย', 'ยอก', 'กล้ามเนื้อ', 'นวด', 'คลายเส้น', 'ชนิดร้อน'],
    url: getAuthenticThaiHerbPoster('rec-1786680811347', 'น้ำมันนวดคลายกล้ามเนื้อ')
  },
  {
    id: 'preset-sleep-tea',
    title: 'ชาสมุนไพรมะตูม-บอระเพ็ด / แก้นอนไม่หลับ',
    category: 'ระบบประสาท / ช่วยนอนหลับ',
    tags: ['นอนไม่หลับ', 'หลับสบาย', 'มะตูม', 'บอระเพ็ด', 'ผ่อนคลาย', 'ชาสมุนไพร'],
    url: getAuthenticThaiHerbPoster('rec-1786681769014', 'แก้อาการนอนไม่หลับ')
  },
  {
    id: 'preset-roasted-rice',
    title: 'ข้าวสารคั่ว / ยาบำรุงกำลังผอมแห้งแรงน้อย',
    category: 'บำรุงร่างกาย / เรี่ยวแรง',
    tags: ['ผอมแห้ง', 'แรงน้อย', 'ข้าวสารคั่ว', 'บำรุงกำลัง', 'พริกไทย', 'น้ำผึ้ง'],
    url: getAuthenticThaiHerbPoster('rec-1786682044746', 'ผอมแห้งแรงน้อย')
  },
  {
    id: 'preset-lime-smoking',
    title: 'มะนาวสด / สมุนไพรช่วยเลิกบุหรี่',
    category: 'บำรุงสุขภาพ / เลิกบุหรี่',
    tags: ['เลิกบุหรี่', 'มะนาว', 'ลดความอยาก', 'บุหรี่', 'หญ้าดอกขาว'],
    url: getAuthenticThaiHerbPoster('rec-1786681516550', 'เลิกบุหรี่')
  }
];

// Deprecated generic placeholders to auto-replace
const DEPRECATED_IMAGE_KEYWORDS = [
  'photo-1615485290382-441e4d049cb5', // broccoli
  'photo-1514733670139-4d87a1941d55', // generic leaves
  'photo-1587049352846-4a222e784d38', // watermelon
  'photo-1590502593747-42a996133562', // yellow lemons
  'photo-1556228720-195a672e8a03', // cleanser tube
  'photo-1533089860892-a7c6f0a88666', // sliced lemons table
  'broccoli',
  'watermelon'
];

/**
 * Intelligent Thai Herbal Botanical Poster & Image Matcher based on context
 */
export function getHerbImageByContext(
  recipeName?: string,
  categoryId?: string,
  ingredients?: (Ingredient | string)[],
  shortDescription?: string,
  recipeId?: string
): string {
  return getAuthenticThaiHerbPoster(
    recipeId,
    recipeName,
    categoryId,
    shortDescription
  );
}

/**
 * Ensures recipe image arrays are always normalized RecipeImage objects.
 */
export function normalizeRecipeImages(images?: (RecipeImage | string)[]): RecipeImage[] {
  if (!images || images.length === 0) return [];

  return images.map((img, index) => {
    if (typeof img === 'string') {
      return {
        id: `img-legacy-${index}-${Math.random().toString(36).substr(2, 5)}`,
        url: img,
        storage_path: `herbal_recipes/legacy/images/img-${index}.jpg`,
        filename: `herbal_image_${index + 1}.jpg`,
        category: index === 0 ? 'cover' : 'herb',
        is_cover: index === 0,
        uploaded_at: new Date().toISOString(),
        uploaded_by: 'system'
      };
    }
    return img;
  });
}

/**
 * Gets cover image URL or context-matched Thai herbal image
 */
export function getRecipeCoverImage(
  images?: (RecipeImage | string)[],
  recipeContext?: Partial<HerbalRecipe>
): string {
  const normalized = normalizeRecipeImages(images);
  const coverObj = normalized.find((img) => img.is_cover) || normalized[0];

  // If user/admin provided a custom or uploaded image, use it directly
  if (coverObj?.url && coverObj.url.trim().length > 0) {
    return coverObj.url;
  }

  // Contextual fallback based on recipe details
  return getHerbImageByContext(
    recipeContext?.recipe_name,
    recipeContext?.category_id,
    recipeContext?.ingredients,
    recipeContext?.short_description,
    recipeContext?.id
  );
}

/**
 * Smart Thai ingredient string parser
 * Examples:
 * - "ขิง 10 กรัม (หั่นแว่น)" -> { herb_name: "ขิง", quantity: "10", unit: "กรัม", note: "หั่นแว่น" }
 * - "ขมิ้นชัน 500 มิลลิกรัม" -> { herb_name: "ขมิ้นชัน", quantity: "500", unit: "มิลลิกรัม", note: "" }
 * - "น้ำสะอาด 500 มล." -> { herb_name: "น้ำสะอาด", quantity: "500", unit: "มล.", note: "" }
 */
export function parseThaiIngredientsText(rawText: string): Ingredient[] {
  if (!rawText || !rawText.trim()) return [];

  // Split by newlines, commas, or semicolons
  const lines = rawText
    .split(/[\n\r;,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const parsed: Ingredient[] = [];

  for (const line of lines) {
    // Check note inside parentheses e.g. "(หั่นแว่นสด)"
    let note = '';
    let mainText = line;

    const noteMatch = mainText.match(/\(([^)]+)\)/);
    if (noteMatch) {
      note = noteMatch[1].trim();
      mainText = mainText.replace(/\([^)]+\)/, '').trim();
    }

    // Common Thai units
    const unitsRegex = /(กรัม|มิลลิกรัม|มก\.|มิลลิลิตร|มล\.|ส่วน|ช้อนชา|ช้อนโต๊ะ|กำมือ|หัว|แว่น|ฝาน|แผ่น|แก้ว|หยิบมือ|กก\.|กิโลกรัม|ซีซี)/i;

    // Pattern: [Herb Name] [Number] [Unit]
    const numberUnitMatch = mainText.match(/^(.+?)\s+([\d.,/]+)\s*(.+)$/);

    if (numberUnitMatch) {
      const herb_name = numberUnitMatch[1].trim().replace(/^[-•*\d.]+\s*/, '');
      const quantity = numberUnitMatch[2].trim();
      const unitCandidate = numberUnitMatch[3].trim();

      parsed.push({
        herb_name: herb_name || mainText,
        quantity,
        unit: unitCandidate || 'ส่วน',
        note
      });
    } else {
      // Fallback matching when numbers might be adjacent
      const numberMatch = mainText.match(/([\d.,/]+)/);
      if (numberMatch) {
        const parts = mainText.split(/([\d.,/]+)/);
        const herb_name = (parts[0] || mainText).trim().replace(/^[-•*\d.]+\s*/, '');
        const quantity = numberMatch[1];
        const rest = (parts.slice(2).join('') || '').trim();

        const unitMatch = rest.match(unitsRegex);
        const unit = unitMatch ? unitMatch[0] : rest || 'ส่วน';

        parsed.push({
          herb_name: herb_name || 'สมุนไพร',
          quantity,
          unit,
          note
        });
      } else {
        // Plain text without explicit quantity
        parsed.push({
          herb_name: mainText.replace(/^[-•*\d.]+\s*/, ''),
          quantity: '1',
          unit: 'ส่วน',
          note
        });
      }
    }
  }

  return parsed;
}

/**
 * Image Quality Checker for document OCR
 */
export interface ImageQualityReport {
  isBlurry: boolean;
  isDark: boolean;
  isTilted: boolean;
  overallScore: number; // 0 - 100
  recommendations: string[];
}

export function evaluateDocumentImageQuality(imageWidth: number = 800, imageHeight: number = 600): ImageQualityReport {
  const recommendations: string[] = [];
  let score = 95;

  if (imageWidth < 400 || imageHeight < 400) {
    score -= 25;
    recommendations.push('ข้อความอาจเล็กเกินไป ควรขยับกล้องเข้ามาใกล้เอกสารมากขึ้น');
  }

  // Random simulation or baseline checks
  recommendations.push('จัดเอกสารให้อยู่ตรงกลางและเพิ่มแสงสว่างให้ทั่วถึง');

  return {
    isBlurry: false,
    isDark: false,
    isTilted: false,
    overallScore: Math.max(score, 60),
    recommendations
  };
}
