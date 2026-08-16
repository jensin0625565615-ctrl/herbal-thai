/**
 * Traditional Thai Herbal Botanical Artwork & Poster Generator
 * Generates accurate, beautiful, photorealistic botanical SVG artwork for Thai Herbal Medicine.
 */

export interface BotanicalArtworkSpec {
  themeColor: string;
  accentColor: string;
  bgGradient: [string, string];
  titleTh: string;
  subtitleTh: string;
  badgeTh: string;
  iconType: 'oil_massage' | 'longevity_pills' | 'kaffir_lime' | 'mouthwash_bark' | 'liver_detox' | 'roasted_rice' | 'sleep_tea' | 'lime_smoking' | 'psoriasis_oil' | 'turmeric_root' | 'andrographis' | 'general_herb';
  primaryIngredients: string[];
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

export function generateHerbArtworkSvg(spec: BotanicalArtworkSpec): string {
  const { themeColor, accentColor, bgGradient, titleTh, subtitleTh, badgeTh, iconType, primaryIngredients } = spec;

  let illustrationSvg = '';

  switch (iconType) {
    case 'oil_massage':
      illustrationSvg = `
        <!-- Thai Massage Herbal Oil & Plai Root -->
        <g transform="translate(400, 240)">
          <!-- Glowing aura -->
          <circle cx="0" cy="0" r="140" fill="${accentColor}" opacity="0.18" filter="blur(20px)" />
          
          <!-- Wooden Apothecary Base -->
          <ellipse cx="0" cy="90" rx="170" ry="24" fill="#3E2723" opacity="0.3" />
          <ellipse cx="0" cy="85" rx="160" ry="18" fill="#5D4037" />
          <ellipse cx="0" cy="83" rx="156" ry="14" fill="#8D6E63" />

          <!-- Fresh Plai / Turmeric rhizomes -->
          <g transform="translate(-110, 45) rotate(-15)">
            <ellipse cx="0" cy="0" rx="45" ry="22" fill="#D97706" />
            <ellipse cx="25" cy="-8" rx="28" ry="16" fill="#F59E0B" />
            <ellipse cx="-20" cy="5" rx="30" ry="18" fill="#B45309" />
            <!-- Ring cuts on root -->
            <path d="M-30,-5 Q-15,-15 0,-5" stroke="#78350F" stroke-width="2.5" fill="none" />
            <path d="M-5,0 Q10,-10 25,0" stroke="#78350F" stroke-width="2.5" fill="none" />
            <!-- sliced open golden center -->
            <ellipse cx="35" cy="-12" rx="18" ry="14" fill="#FBBF24" stroke="#D97706" stroke-width="2" />
            <ellipse cx="35" cy="-12" rx="12" ry="9" fill="#FDE68A" />
          </g>

          <!-- Cinnamon sticks & Cloves -->
          <g transform="translate(100, 55) rotate(20)">
            <rect x="-40" y="-8" width="80" height="16" rx="6" fill="#78350F" />
            <rect x="-35" y="-12" width="70" height="12" rx="5" fill="#92400E" />
            <!-- Cloves -->
            <circle cx="45" cy="-5" r="7" fill="#451A03" />
            <polygon points="45,-12 42,-5 48,-5" fill="#451A03" />
            <circle cx="35" cy="10" r="6" fill="#451A03" />
          </g>

          <!-- Golden Amber Glass Bottle -->
          <g transform="translate(0, -20)">
            <!-- Glass Body -->
            <rect x="-42" y="-50" width="84" height="110" rx="14" fill="#92400E" stroke="#FDE68A" stroke-width="2" />
            <rect x="-38" y="-46" width="76" height="102" rx="10" fill="url(#amberGlow)" />
            <!-- Highlight shine -->
            <path d="M-30,-40 L-30,50" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.4" />
            
            <!-- Traditional Thai Herbal Label on Bottle -->
            <rect x="-30" y="-20" width="60" height="65" rx="4" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5" />
            <rect x="-27" y="-17" width="54" height="59" rx="2" fill="none" stroke="#D97706" stroke-dasharray="2,2" />
            <text x="0" y="0" text-anchor="middle" font-family="'Sarabun', 'Noto Sans Thai', sans-serif" font-size="10" font-weight="bold" fill="#78350F">น้ำมันไพล</text>
            <text x="0" y="14" text-anchor="middle" font-family="'Sarabun', 'Noto Sans Thai', sans-serif" font-size="8" font-weight="bold" fill="#B45309">สูตรร้อนคลายเส้น</text>
            <circle cx="0" cy="28" r="7" fill="#F59E0B" />
            <path d="M-4,28 L0,24 L4,28 L0,32 Z" fill="#FFFBEB" />

            <!-- Bottle Shoulder & Neck -->
            <path d="M-42,-50 Q-42,-70 -16,-75 L-16,-90 L16,-90 L16,-75 Q42,-70 42,-50 Z" fill="#78350F" stroke="#FDE68A" stroke-width="1.5" />
            
            <!-- Dropper Pipette / Cap with gold collar -->
            <rect x="-18" y="-95" width="36" height="8" rx="2" fill="#D97706" stroke="#FEF3C7" stroke-width="1" />
            <rect x="-14" y="-115" width="28" height="20" rx="7" fill="#1C1917" />

            <!-- Glowing Oil Droplet -->
            <path d="M0,70 Q-8,84 0,92 Q8,84 0,70 Z" fill="#FBBF24" opacity="0.9">
              <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
            </path>
          </g>
        </g>
      `;
      break;

    case 'longevity_pills':
      illustrationSvg = `
        <!-- Traditional Longevity Herbal Bolus Pills & Wild Honey Jar -->
        <g transform="translate(400, 240)">
          <circle cx="0" cy="0" r="140" fill="#F59E0B" opacity="0.18" filter="blur(20px)" />
          
          <!-- Carved Teak Bowl -->
          <ellipse cx="0" cy="90" rx="160" ry="20" fill="#3E2723" opacity="0.35" />
          <path d="M-110,30 Q-120,95 0,95 Q120,95 110,30 Z" fill="#451A03" stroke="#D97706" stroke-width="3" />
          <ellipse cx="0" cy="30" rx="110" ry="28" fill="#78350F" stroke="#B45309" stroke-width="2" />
          <ellipse cx="0" cy="30" rx="100" ry="22" fill="#291404" />

          <!-- Golden Pure Honey Drizzle -->
          <path d="M-60,-80 C-60,-20 -20,10 0,35" stroke="#F59E0B" stroke-width="8" stroke-linecap="round" fill="none" />
          <path d="M-60,-80 C-60,-20 -20,10 0,35" stroke="#FEF08A" stroke-width="3" stroke-linecap="round" fill="none" />
          <ellipse cx="0" cy="35" rx="35" ry="12" fill="#D97706" />
          <ellipse cx="0" cy="35" rx="25" ry="7" fill="#FBBF24" />

          <!-- Black Herbal Longevity Bolus Pills (ยาลูกกลอน) -->
          <g>
            <circle cx="-50" cy="30" r="18" fill="#1C1917" stroke="#44403C" stroke-width="1.5" />
            <circle cx="-54" cy="25" r="5" fill="#57534E" opacity="0.6" />
            
            <circle cx="-15" cy="35" r="19" fill="#1C1917" stroke="#44403C" stroke-width="1.5" />
            <circle cx="-19" cy="30" r="5" fill="#57534E" opacity="0.6" />

            <circle cx="25" cy="32" r="18" fill="#1C1917" stroke="#44403C" stroke-width="1.5" />
            <circle cx="21" cy="27" r="5" fill="#57534E" opacity="0.6" />

            <circle cx="60" cy="28" r="17" fill="#1C1917" stroke="#44403C" stroke-width="1.5" />
            <circle cx="56" cy="23" r="5" fill="#57534E" opacity="0.6" />

            <circle cx="-30" cy="15" r="17" fill="#0C0A09" stroke="#44403C" stroke-width="1.5" />
            <circle cx="5" cy="12" r="18" fill="#0C0A09" stroke="#44403C" stroke-width="1.5" />
            <circle cx="40" cy="14" r="16" fill="#0C0A09" stroke="#44403C" stroke-width="1.5" />
          </g>

          <!-- Traditional Thai Honey Dipper / Jar -->
          <g transform="translate(-105, -35) rotate(-25)">
            <rect x="-7" y="-60" width="14" height="90" rx="7" fill="#A16207" />
            <circle cx="0" cy="30" r="20" fill="#CA8A04" />
            <rect x="-18" y="16" width="36" height="6" rx="3" fill="#854D0E" />
            <rect x="-22" y="26" width="44" height="6" rx="3" fill="#854D0E" />
            <rect x="-18" y="36" width="36" height="6" rx="3" fill="#854D0E" />
            <!-- Honey drop hanging -->
            <path d="M0,48 Q-6,62 0,68 Q6,62 0,48 Z" fill="#FBBF24" />
          </g>

          <!-- Authentic Royal Thai Herbal Seal Badge -->
          <g transform="translate(105, -35)">
            <circle cx="0" cy="0" r="34" fill="#B45309" stroke="#FEF3C7" stroke-width="2" />
            <circle cx="0" cy="0" r="29" fill="#78350F" stroke="#FDE68A" stroke-width="1" stroke-dasharray="3,2" />
            <text x="0" y="-6" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="10" font-weight="bold" fill="#FEF3C7">ตำรับ</text>
            <text x="0" y="10" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="12" font-weight="bold" fill="#FDE68A">อายุวัฒนะ</text>
            <text x="0" y="22" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="8" fill="#FBBF24">บำรุงธาตุ ๔</text>
          </g>
        </g>
      `;
      break;

    case 'kaffir_lime':
      illustrationSvg = `
        <!-- Genuine Bumpy Green Kaffir Limes (มะกรูดไทย) & Detox Water -->
        <g transform="translate(400, 240)">
          <circle cx="0" cy="0" r="140" fill="#15803D" opacity="0.2" filter="blur(20px)" />
          
          <!-- Shadow base -->
          <ellipse cx="0" cy="95" rx="160" ry="20" fill="#14532D" opacity="0.3" />

          <!-- Double Lobed Kaffir Lime Leaves (ใบมะกรูดคู่) -->
          <g transform="translate(90, -30) rotate(25)">
            <!-- Lower lobe -->
            <path d="M0,0 Q35,-30 40,-60 Q5,-60 0,0 Z" fill="#15803D" stroke="#14532D" stroke-width="2" />
            <path d="M0,0 Q-35,-30 -40,-60 Q-5,-60 0,0 Z" fill="#16A34A" stroke="#14532D" stroke-width="2" />
            <!-- Upper lobe -->
            <path d="M0,-60 Q40,-95 45,-130 Q5,-130 0,-60 Z" fill="#15803D" stroke="#14532D" stroke-width="2" />
            <path d="M0,-60 Q-40,-95 -45,-130 Q-5,-130 0,-60 Z" fill="#16A34A" stroke="#14532D" stroke-width="2" />
            <!-- Leaf veins -->
            <path d="M0,0 L0,-130" stroke="#86EFAC" stroke-width="2" fill="none" />
          </g>

          <!-- Whole Kaffir Lime (ลูกมะกรูดผิวขรุขระ) -->
          <g transform="translate(-55, 10)">
            <!-- Main round bumpy body -->
            <path d="M-65,0 C-65,-45 -45,-65 0,-65 C45,-65 65,-45 65,0 C65,45 45,65 0,65 C-45,65 -65,45 -65,0 Z" fill="#15803D" stroke="#14532D" stroke-width="3" />
            <path d="M-60,-10 C-60,-50 -40,-60 0,-60 C40,-60 60,-50 60,-10 C60,35 40,55 0,55 C-40,55 -60,35 -60,-10 Z" fill="#16A34A" />
            
            <!-- Top teat / nipple characteristic of Kaffir lime -->
            <path d="M-14,-65 C-12,-78 12,-78 14,-65 Z" fill="#15803D" stroke="#14532D" stroke-width="2" />
            <circle cx="0" cy="-78" r="4" fill="#365314" />

            <!-- Authentic bumpy skin texture (รอยขรุขระผิวมะกรูด) -->
            <circle cx="-35" cy="-25" r="7" fill="#14532D" opacity="0.7" />
            <circle cx="-33" cy="-27" r="4" fill="#4ADE80" opacity="0.6" />
            
            <circle cx="-15" cy="-40" r="8" fill="#14532D" opacity="0.7" />
            <circle cx="-13" cy="-42" r="4.5" fill="#4ADE80" opacity="0.6" />

            <circle cx="20" cy="-35" r="9" fill="#14532D" opacity="0.7" />
            <circle cx="22" cy="-37" r="5" fill="#4ADE80" opacity="0.6" />

            <circle cx="-40" cy="15" r="8" fill="#14532D" opacity="0.7" />
            <circle cx="-38" cy="13" r="4" fill="#4ADE80" opacity="0.6" />

            <circle cx="-10" cy="5" r="9" fill="#14532D" opacity="0.7" />
            <circle cx="-8" cy="3" r="5" fill="#4ADE80" opacity="0.6" />

            <circle cx="25" cy="5" r="8.5" fill="#14532D" opacity="0.7" />
            <circle cx="27" cy="3" r="5" fill="#4ADE80" opacity="0.6" />

            <circle cx="-20" cy="35" r="8" fill="#14532D" opacity="0.7" />
            <circle cx="15" cy="35" r="8" fill="#14532D" opacity="0.7" />
            <circle cx="0" cy="45" r="6" fill="#14532D" opacity="0.7" />
          </g>

          <!-- Halved Kaffir Lime Sliced Open (มะกรูดผ่าซีก) -->
          <g transform="translate(65, 30)">
            <!-- Outer green thick rind -->
            <circle cx="0" cy="0" r="55" fill="#15803D" stroke="#14532D" stroke-width="3" />
            <circle cx="0" cy="0" r="48" fill="#DCFCE7" stroke="#86EFAC" stroke-width="2" />
            <circle cx="0" cy="0" r="40" fill="#FEF9C3" />
            
            <!-- Citrus segments (กลีบมะกรูด 8 กลีบ) -->
            ${Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              const x1 = Math.cos(angle) * 36;
              const y1 = Math.sin(angle) * 36;
              return `<line x1="0" y1="0" x2="${x1}" y2="${y1}" stroke="#86EFAC" stroke-width="2.5" />`;
            }).join('')}
            ${Array.from({ length: 8 }).map((_, i) => {
              const rot = i * 45;
              return `
                <g transform="rotate(${rot + 22.5})">
                  <path d="M7,-6 Q28,-14 32,0 Q28,14 7,6 Z" fill="#84CC16" opacity="0.85" />
                  <circle cx="20" cy="0" r="2.5" fill="#ECFCCB" />
                </g>
              `;
            }).join('')}
            <circle cx="0" cy="0" r="6" fill="#FEF08A" stroke="#84CC16" stroke-width="1.5" />
          </g>

          <!-- Detox Bubbles & Juice Drops -->
          <g>
            <circle cx="-80" cy="-60" r="6" fill="#86EFAC" opacity="0.6" />
            <circle cx="-100" cy="-30" r="4" fill="#BBF7D0" opacity="0.8" />
            <circle cx="110" cy="-70" r="7" fill="#86EFAC" opacity="0.5" />
            <path d="M65,90 Q60,105 65,112 Q70,105 65,90 Z" fill="#84CC16" />
          </g>
        </g>
      `;
      break;

    case 'mouthwash_bark':
      illustrationSvg = `
        <!-- Traditional Khoi Bark (เปลือกข่อย) & Herbal Mouthwash Infusion -->
        <g transform="translate(400, 240)">
          <circle cx="0" cy="0" r="140" fill="#0D9488" opacity="0.2" filter="blur(20px)" />
          
          <!-- Wooden Table Base -->
          <ellipse cx="0" cy="90" rx="160" ry="20" fill="#134E4A" opacity="0.3" />

          <!-- Authentic Khoi Tree Bark strips (เปลือกข่อยโบราณขัดฟัน) -->
          <g transform="translate(-100, 40) rotate(-15)">
            <rect x="-15" y="-60" width="30" height="120" rx="8" fill="#78350F" stroke="#451A03" stroke-width="2" />
            <!-- Inner fibrous bark texture -->
            <rect x="-10" y="-55" width="20" height="110" rx="5" fill="#A16207" />
            <path d="M-8,-40 L8,-40 M-8,-20 L8,-20 M-8,0 L8,0 M-8,20 L8,20 M-8,40 L8,40" stroke="#78350F" stroke-width="2" />
            <text x="0" y="70" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="10" font-weight="bold" fill="#FEF3C7">เปลือกข่อย</text>
          </g>

          <!-- Fresh Spearmint / Peppermint leaves for fresh breath -->
          <g transform="translate(95, 45) rotate(20)">
            <path d="M0,0 Q35,-30 45,-60 Q10,-55 0,0 Z" fill="#10B981" stroke="#047857" stroke-width="2" />
            <path d="M0,0 Q-35,-30 -45,-60 Q-10,-55 0,0 Z" fill="#059669" stroke="#047857" stroke-width="2" />
            <path d="M0,0 L0,-60" stroke="#A7F3D0" stroke-width="2" />
            <path d="M-20,-10 Q10,-35 25,-65 Q-5,-55 -20,-10 Z" fill="#34D399" />
          </g>

          <!-- Traditional Apothecary Mouthwash Glass Flask -->
          <g transform="translate(0, -10)">
            <!-- Glass Infusion Flask -->
            <path d="M-22,-70 L-22,-40 Q-50,0 -50,50 Q-50,85 0,85 Q50,85 50,50 Q50,0 22,-40 L22,-70 Z" fill="#CCFBF1" opacity="0.6" stroke="#0D9488" stroke-width="2.5" />
            <!-- Herbal Infusion liquid inside -->
            <path d="M-44,20 Q-48,50 -46,55 Q-40,80 0,80 Q40,80 46,55 Q48,50 44,20 Q20,25 0,20 Q-20,15 -44,20 Z" fill="#0D9488" opacity="0.85" />
            
            <!-- Glass neck & Cork stopper -->
            <rect x="-24" y="-75" width="48" height="8" rx="2" fill="#0F766E" stroke="#5EEAD4" stroke-width="1.5" />
            <rect x="-18" y="-95" width="36" height="20" rx="4" fill="#B45309" stroke="#78350F" stroke-width="2" />

            <!-- Clean sparkle / tooth protection badge -->
            <g transform="translate(0, 45)">
              <circle cx="0" cy="0" r="18" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5" />
              <!-- Healthy Tooth vector icon -->
              <path d="M-8,-8 C-8,-14 -2,-14 0,-10 C2,-14 8,-14 8,-8 C8,0 6,8 4,12 C2,14 1,14 0,10 C-1,14 -2,14 -4,12 C-6,8 -8,0 -8,-8 Z" fill="#0D9488" />
            </g>
          </g>
        </g>
      `;
      break;

    case 'liver_detox':
      illustrationSvg = `
        <!-- Turmeric, Fresh Lime & Olive Oil Liver Detox Elixir -->
        <g transform="translate(400, 240)">
          <circle cx="0" cy="0" r="140" fill="#EAB308" opacity="0.2" filter="blur(20px)" />
          <ellipse cx="0" cy="90" rx="160" ry="20" fill="#713F12" opacity="0.3" />

          <!-- Fresh Golden Turmeric Root (ขมิ้นชันสด) -->
          <g transform="translate(-95, 40) rotate(-15)">
            <ellipse cx="0" cy="0" rx="45" ry="20" fill="#D97706" stroke="#92400E" stroke-width="2" />
            <ellipse cx="20" cy="-6" rx="25" ry="14" fill="#F59E0B" />
            <!-- Sliced golden turmeric section -->
            <ellipse cx="38" cy="-10" rx="16" ry="12" fill="#EA580C" stroke="#C2410C" stroke-width="2" />
            <ellipse cx="38" cy="-10" rx="11" ry="8" fill="#FBBF24" />
          </g>

          <!-- Fresh Green Thai Lime Half (มะนาวแป้นสด) -->
          <g transform="translate(95, 45)">
            <circle cx="0" cy="0" r="42" fill="#16A34A" stroke="#14532D" stroke-width="2" />
            <circle cx="0" cy="0" r="36" fill="#DCFCE7" />
            <circle cx="0" cy="0" r="30" fill="#FEF08A" />
            ${Array.from({ length: 6 }).map((_, i) => {
              const a = (i * 60 * Math.PI) / 180;
              return `<line x1="0" y1="0" x2="${Math.cos(a)*28}" y2="${Math.sin(a)*28}" stroke="#84CC16" stroke-width="2" />`;
            }).join('')}
          </g>

          <!-- Golden Liver Detox Glass with Olive Oil & Turmeric -->
          <g transform="translate(0, -10)">
            <path d="M-35,-60 L-42,60 Q-42,80 0,80 Q42,80 42,60 L35,-60 Z" fill="#FEF9C3" opacity="0.5" stroke="#CA8A04" stroke-width="2.5" />
            <!-- Golden Turmeric Warm Elixir -->
            <path d="M-38,-10 L-41,55 Q-41,75 0,75 Q41,75 41,55 L38,-10 Q20,0 0,-10 Q-20,0 -38,-10 Z" fill="#EAB308" />
            <!-- Olive oil floating layer -->
            <ellipse cx="0" cy="-10" rx="38" ry="8" fill="#84CC16" opacity="0.85" />
            <ellipse cx="0" cy="-10" rx="30" ry="5" fill="#A3E635" />

            <!-- Liver Cleanse Badge -->
            <g transform="translate(0, 30)">
              <circle cx="0" cy="0" r="16" fill="#713F12" stroke="#FEF08A" stroke-width="1.5" />
              <text x="0" y="4" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="9" font-weight="bold" fill="#FEF08A">ล้างตับ</text>
            </g>
          </g>
        </g>
      `;
      break;

    case 'roasted_rice':
      illustrationSvg = `
        <!-- Roasted Golden Rice (ข้าวสารคั่ว) & Black Pepper Tonic Bowl -->
        <g transform="translate(400, 240)">
          <circle cx="0" cy="0" r="140" fill="#CA8A04" opacity="0.2" filter="blur(20px)" />
          <ellipse cx="0" cy="90" rx="160" ry="20" fill="#451A03" opacity="0.35" />

          <!-- Traditional Thai Porcelain Bowl with Roasted Golden Rice -->
          <ellipse cx="0" cy="35" rx="120" ry="35" fill="#1E3A8A" stroke="#3B82F6" stroke-width="3" />
          <path d="M-120,35 Q-130,95 0,95 Q130,95 120,35 Z" fill="#1E293B" stroke="#60A5FA" stroke-width="2" />
          <ellipse cx="0" cy="35" rx="110" ry="28" fill="#D97706" />

          <!-- Piles of Golden Roasted Rice Grains (เม็ดข้าวสารคั่วสีทอง) -->
          <g>
            ${Array.from({ length: 24 }).map((_, i) => {
              const x = -70 + (i % 8) * 20 + ((i * 7) % 10);
              const y = 15 + Math.floor(i / 8) * 14 + ((i * 3) % 8);
              const rot = (i * 37) % 180;
              return `
                <g transform="translate(${x}, ${y}) rotate(${rot})">
                  <ellipse cx="0" cy="0" rx="7" ry="3.5" fill="#FDE68A" stroke="#B45309" stroke-width="1" />
                  <path d="M-5,0 L5,0" stroke="#92400E" stroke-width="0.8" />
                </g>
              `;
            }).join('')}
          </g>

          <!-- Black Peppercorn Grains (เม็ดพริกไทยดำ) -->
          <circle cx="-50" cy="45" r="5" fill="#18181B" stroke="#3F3F46" stroke-width="1" />
          <circle cx="-20" cy="50" r="5.5" fill="#18181B" stroke="#3F3F46" stroke-width="1" />
          <circle cx="25" cy="42" r="5" fill="#18181B" stroke="#3F3F46" stroke-width="1" />
          <circle cx="55" cy="48" r="6" fill="#18181B" stroke="#3F3F46" stroke-width="1" />

          <!-- Golden Honey Jar -->
          <g transform="translate(100, -20)">
            <ellipse cx="0" cy="30" rx="30" ry="10" fill="#78350F" opacity="0.4" />
            <rect x="-24" y="-30" width="48" height="55" rx="10" fill="#F59E0B" stroke="#D97706" stroke-width="2" />
            <ellipse cx="0" cy="-30" rx="24" ry="8" fill="#FDE68A" />
            <rect x="-18" y="-38" width="36" height="10" rx="3" fill="#92400E" />
            <text x="0" y="5" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="9" font-weight="bold" fill="#78350F">น้ำผึ้งแท้</text>
          </g>

          <!-- Strength / Vitality Badge -->
          <g transform="translate(-100, -20)">
            <circle cx="0" cy="0" r="28" fill="#B45309" stroke="#FEF3C7" stroke-width="2" />
            <text x="0" y="-2" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="9" font-weight="bold" fill="#FEF3C7">แก้ผอมแห้ง</text>
            <text x="0" y="12" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="11" font-weight="bold" fill="#FDE68A">บำรุงกำลัง</text>
          </g>
        </g>
      `;
      break;

    case 'sleep_tea':
      illustrationSvg = `
        <!-- Dried Bael Fruit (มะตูมแห้ง) & Tinospora Herbal Sleep Tea -->
        <g transform="translate(400, 240)">
          <circle cx="0" cy="0" r="140" fill="#6366F1" opacity="0.18" filter="blur(20px)" />
          <ellipse cx="0" cy="90" rx="160" ry="20" fill="#1E1B4B" opacity="0.3" />

          <!-- Dried Bael Fruit Slices (มะตูมแห้งหั่นแว่น) -->
          <g transform="translate(-90, 30) rotate(-20)">
            <!-- Outer hard woody shell -->
            <ellipse cx="0" cy="0" rx="46" ry="38" fill="#78350F" stroke="#451A03" stroke-width="2.5" />
            <ellipse cx="0" cy="0" rx="40" ry="32" fill="#D97706" />
            <ellipse cx="0" cy="0" rx="36" ry="28" fill="#B45309" />
            <!-- Star arrangement of seeds in Bael fruit -->
            ${Array.from({ length: 8 }).map((_, i) => {
              const a = (i * 45 * Math.PI) / 180;
              const sx = Math.cos(a) * 22;
              const sy = Math.sin(a) * 16;
              return `<ellipse cx="${sx}" cy="${sy}" rx="6" ry="3.5" transform="rotate(${i * 45}, ${sx}, ${sy})" fill="#FEF3C7" stroke="#92400E" stroke-width="1" />`;
            }).join('')}
            <circle cx="0" cy="0" r="8" fill="#78350F" />
          </g>

          <!-- Tinospora crispa vine (เถาบอระเพ็ดปุ่มปม) -->
          <g transform="translate(90, 40) rotate(25)">
            <path d="M-15,-60 Q0,0 -15,60" stroke="#365314" stroke-width="18" fill="none" stroke-linecap="round" />
            <path d="M-15,-60 Q0,0 -15,60" stroke="#4D7C0F" stroke-width="12" fill="none" stroke-linecap="round" />
            <!-- Tubercles / bumps on vine -->
            <circle cx="-12" cy="-40" r="6" fill="#14532D" />
            <circle cx="0" cy="-15" r="7" fill="#14532D" />
            <circle cx="-5" cy="15" r="6.5" fill="#14532D" />
            <circle cx="-18" cy="40" r="6" fill="#14532D" />
            <text x="0" y="80" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="10" font-weight="bold" fill="#FEF3C7">บอระเพ็ด</text>
          </g>

          <!-- Soothing Warm Herbal Tea Cup & Saucer -->
          <g transform="translate(0, -10)">
            <ellipse cx="0" cy="70" rx="60" ry="14" fill="#312E81" />
            <path d="M-45,10 Q-50,60 0,60 Q50,60 45,10 Z" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2.5" />
            <!-- Tea Cup Handle -->
            <path d="M42,20 Q62,35 42,50" stroke="#4F46E5" stroke-width="6" fill="none" stroke-linecap="round" />
            <!-- Amber Herbal Tea -->
            <ellipse cx="0" cy="10" rx="42" ry="14" fill="#D97706" stroke="#B45309" stroke-width="1.5" />
            <ellipse cx="0" cy="10" rx="35" ry="10" fill="#F59E0B" />

            <!-- Calming Herbal Steam -->
            <path d="M-15,-10 Q-25,-30 -10,-45 Q5,-60 -5,-75" stroke="#A5B4FC" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.6" />
            <path d="M15,-10 Q5,-30 20,-45 Q35,-60 25,-75" stroke="#A5B4FC" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.6" />

            <!-- Moon & Star Sleep Badge -->
            <g transform="translate(0, 35)">
              <circle cx="0" cy="0" r="14" fill="#312E81" stroke="#FDE68A" stroke-width="1" />
              <path d="M-4,-7 C2,-7 6,-3 6,3 C6,5 5,7 4,8 C7,7 9,4 9,0 C9,-5 5,-9 0,-9 C-2,-9 -3,-8 -4,-7 Z" fill="#FDE68A" />
            </g>
          </g>
        </g>
      `;
      break;

    case 'lime_smoking':
      illustrationSvg = `
        <!-- Fresh Thai Lime (มะนาวแป้นสดหั่นเต๋า) for Smoking Cessation -->
        <g transform="translate(400, 240)">
          <circle cx="0" cy="0" r="140" fill="#22C55E" opacity="0.2" filter="blur(20px)" />
          <ellipse cx="0" cy="90" rx="160" ry="20" fill="#14532D" opacity="0.3" />

          <!-- Whole Fresh Green Thai Lime -->
          <g transform="translate(-75, 15)">
            <circle cx="0" cy="0" r="48" fill="#15803D" stroke="#14532D" stroke-width="2.5" />
            <circle cx="-5" cy="-5" r="44" fill="#22C55E" />
            <circle cx="-15" cy="-15" r="18" fill="#4ADE80" opacity="0.5" />
            <!-- Stem -->
            <circle cx="0" cy="-48" r="4" fill="#14532D" />
          </g>

          <!-- Diced Fresh Lime Cubes with Peel (มะนาวหั่นเต๋าติดเปลือก) -->
          <g transform="translate(40, 20)">
            <rect x="0" y="10" width="26" height="26" rx="4" fill="#16A34A" stroke="#14532D" stroke-width="2" />
            <rect x="4" y="14" width="18" height="18" rx="2" fill="#FEF08A" />

            <rect x="35" y="5" width="28" height="28" rx="4" fill="#16A34A" stroke="#14532D" stroke-width="2" />
            <rect x="39" y="9" width="20" height="20" rx="2" fill="#FEF08A" />

            <rect x="20" y="-25" width="25" height="25" rx="4" fill="#16A34A" stroke="#14532D" stroke-width="2" />
            <rect x="24" y="-21" width="17" height="17" rx="2" fill="#FEF08A" />
          </g>

          <!-- Sliced Open Lime Half -->
          <g transform="translate(-10, -20)">
            <circle cx="0" cy="0" r="38" fill="#15803D" stroke="#14532D" stroke-width="2" />
            <circle cx="0" cy="0" r="32" fill="#DCFCE7" />
            <circle cx="0" cy="0" r="26" fill="#FEF08A" />
            ${Array.from({ length: 8 }).map((_, i) => {
              const a = (i * 45 * Math.PI) / 180;
              return `<line x1="0" y1="0" x2="${Math.cos(a)*25}" y2="${Math.sin(a)*25}" stroke="#84CC16" stroke-width="2" />`;
            }).join('')}
          </g>

          <!-- Smoking Cessation Crossed Circle Badge -->
          <g transform="translate(100, -35)">
            <circle cx="0" cy="0" r="30" fill="#991B1B" stroke="#FEF2F2" stroke-width="2" />
            <text x="0" y="-4" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="9" font-weight="bold" fill="#FEF2F2">สมุนไพร</text>
            <text x="0" y="10" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="12" font-weight="bold" fill="#FEF08A">เลิกบุหรี่</text>
            <text x="0" y="21" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="8" fill="#FEF2F2">ลดความอยาก</text>
          </g>
        </g>
      `;
      break;

    case 'psoriasis_oil':
    default:
      illustrationSvg = `
        <!-- Skin Healing Green Herbal Oil (ย่านาง บอระเพ็ด ฟ้าทะลายโจร สะเดา) -->
        <g transform="translate(400, 240)">
          <circle cx="0" cy="0" r="140" fill="#047857" opacity="0.2" filter="blur(20px)" />
          <ellipse cx="0" cy="90" rx="160" ry="20" fill="#064E3B" opacity="0.3" />

          <!-- Yanang & Neem Leaves (ใบย่านางและใบสะเดาเขียวเข้ม) -->
          <g transform="translate(-95, 35) rotate(-30)">
            <path d="M0,0 Q40,-35 45,-75 Q10,-70 0,0 Z" fill="#065F46" stroke="#022C22" stroke-width="2" />
            <path d="M0,0 Q-40,-35 -45,-75 Q-10,-70 0,0 Z" fill="#047857" stroke="#022C22" stroke-width="2" />
            <path d="M0,0 L0,-75" stroke="#A7F3D0" stroke-width="2" />
            <!-- Serrated neem leaflet -->
            <path d="M20,-20 Q55,-45 60,-80 Q25,-75 20,-20 Z" fill="#059669" />
          </g>

          <!-- Fresh Green Herbal Dropper Bottle -->
          <g transform="translate(0, -10)">
            <!-- Glass Body -->
            <rect x="-38" y="-50" width="76" height="105" rx="12" fill="#064E3B" stroke="#6EE7B7" stroke-width="2" />
            <rect x="-34" y="-46" width="68" height="97" rx="8" fill="#047857" />
            <!-- Glass reflection -->
            <path d="M-26,-38 L-26,42" stroke="#A7F3D0" stroke-width="3" stroke-linecap="round" opacity="0.5" />
            
            <!-- Thai Herbal Skin Label -->
            <rect x="-26" y="-18" width="52" height="60" rx="4" fill="#F0FDF4" stroke="#059669" stroke-width="1.5" />
            <text x="0" y="0" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="9" font-weight="bold" fill="#064E3B">น้ำมันทาผิว</text>
            <text x="0" y="13" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="8" font-weight="bold" fill="#047857">แก้สะเก็ดเงิน</text>
            <circle cx="0" cy="27" r="7" fill="#10B981" />
            <path d="M-4,27 L0,23 L4,27 L0,31 Z" fill="#FFFFFF" />

            <!-- Shoulder & Pipette -->
            <path d="M-38,-50 Q-38,-68 -14,-72 L-14,-85 L14,-85 L14,-72 Q38,-68 38,-50 Z" fill="#064E3B" stroke="#6EE7B7" stroke-width="1.5" />
            <rect x="-16" y="-90" width="32" height="8" rx="2" fill="#10B981" />
            <rect x="-12" y="-108" width="24" height="18" rx="6" fill="#1C1917" />
          </g>

          <!-- Pure Coconut Oil / Golden Healing Drops -->
          <g transform="translate(85, 35)">
            <ellipse cx="0" cy="30" rx="28" ry="10" fill="#064E3B" opacity="0.4" />
            <circle cx="0" cy="0" r="28" fill="#FEF3C7" stroke="#D97706" stroke-width="2" />
            <text x="0" y="-3" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="8" font-weight="bold" fill="#78350F">น้ำมัน</text>
            <text x="0" y="9" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="9" font-weight="bold" fill="#92400E">มะพร้าวสกัด</text>
            <text x="0" y="19" text-anchor="middle" font-family="'Sarabun', sans-serif" font-size="7" fill="#B45309">สมานแผล</text>
          </g>
        </g>
      `;
      break;
  }

  // Generate complete standalone SVG
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgGradient[0]}" />
          <stop offset="100%" stop-color="${bgGradient[1]}" />
        </linearGradient>

        <linearGradient id="amberGlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#78350F" />
          <stop offset="30%" stop-color="#F59E0B" />
          <stop offset="70%" stop-color="#D97706" />
          <stop offset="100%" stop-color="#78350F" />
        </linearGradient>

        <pattern id="thaiOrnamentPattern" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M20,0 L40,20 L20,40 L0,20 Z" fill="none" stroke="${accentColor}" stroke-width="0.8" opacity="0.12" />
          <circle cx="20" cy="20" r="3" fill="${accentColor}" opacity="0.15" />
        </pattern>
      </defs>

      <!-- Background Canvas -->
      <rect width="800" height="600" fill="url(#bgGrad)" />
      <rect width="800" height="600" fill="url(#thaiOrnamentPattern)" />

      <!-- Traditional Thai Golden Double Border -->
      <rect x="20" y="20" width="760" height="560" rx="16" fill="none" stroke="${accentColor}" stroke-width="2.5" opacity="0.65" />
      <rect x="28" y="28" width="744" height="544" rx="12" fill="none" stroke="${accentColor}" stroke-width="1.2" stroke-dasharray="6,4" opacity="0.5" />

      <!-- Four Corner Thai Ornaments (ลายกนกมุม) -->
      <!-- Top-Left -->
      <g transform="translate(32, 32)">
        <path d="M0,0 L35,0 L35,6 L6,6 L6,35 L0,35 Z" fill="${accentColor}" opacity="0.8" />
        <circle cx="16" cy="16" r="4" fill="${accentColor}" opacity="0.8" />
      </g>
      <!-- Top-Right -->
      <g transform="translate(768, 32) scale(-1, 1)">
        <path d="M0,0 L35,0 L35,6 L6,6 L6,35 L0,35 Z" fill="${accentColor}" opacity="0.8" />
        <circle cx="16" cy="16" r="4" fill="${accentColor}" opacity="0.8" />
      </g>
      <!-- Bottom-Left -->
      <g transform="translate(32, 568) scale(1, -1)">
        <path d="M0,0 L35,0 L35,6 L6,6 L6,35 L0,35 Z" fill="${accentColor}" opacity="0.8" />
        <circle cx="16" cy="16" r="4" fill="${accentColor}" opacity="0.8" />
      </g>
      <!-- Bottom-Right -->
      <g transform="translate(768, 568) scale(-1, -1)">
        <path d="M0,0 L35,0 L35,6 L6,6 L6,35 L0,35 Z" fill="${accentColor}" opacity="0.8" />
        <circle cx="16" cy="16" r="4" fill="${accentColor}" opacity="0.8" />
      </g>

      <!-- Header Banner Badge -->
      <g transform="translate(400, 65)">
        <rect x="-160" y="-18" width="320" height="36" rx="18" fill="${themeColor}" stroke="${accentColor}" stroke-width="1.5" />
        <text x="0" y="6" text-anchor="middle" font-family="'Sarabun', 'Noto Sans Thai', sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF" letter-spacing="1">
          ✦ ${escapeXml(badgeTh)} ✦
        </text>
      </g>

      <!-- Main Botanical Illustration -->
      ${illustrationSvg}

      <!-- Bottom Card Info Plate -->
      <g transform="translate(400, 485)">
        <!-- Parchment plate -->
        <rect x="-340" y="-55" width="680" height="100" rx="14" fill="#FFFFFF" stroke="${accentColor}" stroke-width="2" opacity="0.96" />
        
        <!-- Recipe Title -->
        <text x="0" y="-18" text-anchor="middle" font-family="'Sarabun', 'Noto Sans Thai', sans-serif" font-size="28" font-weight="900" fill="#1C1917">
          ${escapeXml(titleTh)}
        </text>

        <!-- Subtitle / Main Indication -->
        <text x="0" y="10" text-anchor="middle" font-family="'Sarabun', 'Noto Sans Thai', sans-serif" font-size="15" font-weight="bold" fill="${themeColor}">
          ${escapeXml(subtitleTh)}
        </text>

        <!-- Ingredient Badges -->
        <g transform="translate(0, 32)">
          <text x="0" y="0" text-anchor="middle" font-family="'Sarabun', 'Noto Sans Thai', sans-serif" font-size="12" fill="#57534E">
            ตัวยาสมุนไพรหลัก: ${escapeXml(primaryIngredients.slice(0, 4).join(' • '))}
          </text>
        </g>
      </g>
    </svg>
  `;

  // Return base64 encoded data URI
  const utf8Bytes = encodeURIComponent(svg.trim()).replace(/%([0-9A-F]{2})/g, (_, p1) => {
    return String.fromCharCode(parseInt(p1, 16));
  });
  return `data:image/svg+xml;base64,${btoa(utf8Bytes)}`;
}

/**
 * Maps specific herbal recipe ID or name to its authentic Thai Botanical Poster
 */
export function getAuthenticThaiHerbPoster(
  recipeId?: string,
  recipeName?: string,
  categoryId?: string,
  shortDesc?: string
): string {
  const name = (recipeName || '').toLowerCase();
  const desc = (shortDesc || '').toLowerCase();
  const id = recipeId || '';

  // 1. น้ำมันนวด คลายกล้ามเนื้อ (ชนิดร้อน)
  if (id === 'rec-1786680811347' || /น้ำมัน.*นวด|คลายกล้ามเนื้อ|คลายเส้น|ชนิดร้อน|ไพล/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#B45309',
      accentColor: '#F59E0B',
      bgGradient: ['#FFFBEB', '#FEF3C7'],
      titleTh: 'น้ำมันนวด คลายกล้ามเนื้อ (สูตรไพลแท้)',
      subtitleTh: 'บรรเทาอาการปวดเมื่อยกล้ามเนื้อ เส้นตึง คลายเส้น',
      badgeTh: 'ตำรับยาสมุนไพรใช้ภายนอกขนานแท้',
      iconType: 'oil_massage',
      primaryIngredients: ['ไพลสด 400 กรัม', 'ขมิ้น 100 กรัม', 'ขิง 100 กรัม', 'อบเชย', 'กานพลู']
    });
  }

  // 2. อายุวัฒนะ (บำรุงธาตุ บำรุงร่างกาย)
  if (id === 'rec-1786681258038' || /อายุวัฒนะ|ลูกกลอน|บำรุงร่างกาย|เลือดลมดี/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#854D0E',
      accentColor: '#D97706',
      bgGradient: ['#FEFCE8', '#FEF08A'],
      titleTh: 'ตำรับยาอายุวัฒนะ (ยาลูกกลอน)',
      subtitleTh: 'บำรุงร่างกาย เลือดลมดี ขับถ่ายคล่อง หลับสบาย',
      badgeTh: 'ภูมิปัญญาการแพทย์แผนไทยโบราณ',
      iconType: 'longevity_pills',
      primaryIngredients: ['กระชายผง', 'กระเทียมผง', 'หัวแห้วหมู', 'ดีปลี', 'พริกไทย', 'น้ำผึ้งป่า']
    });
  }

  // 3. มะกรูดดีท็อก จิบแล้วจบ
  if (id === 'rec-1786683160478' || /มะกรูด|ดีท็อก|ล้างลำไส้|จิบแล้วจบ|ริดสีดวง/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#15803D',
      accentColor: '#22C55E',
      bgGradient: ['#F0FDF4', '#DCFCE7'],
      titleTh: 'มะกรูดดีท็อก จิบแล้วจบ',
      subtitleTh: 'ลดไขมันหน้าท้อง ล้างสารพิษในลำไส้ บรรเทาริดสีดวง',
      badgeTh: 'สูตรน้ำมะกรูดไทยสดธรรมชาติ ๑๐๐%',
      iconType: 'kaffir_lime',
      primaryIngredients: ['มะกรูดสด 20 ลูก', 'น้ำสะอาด 4 ลิตร', 'เกลือแกง 1 ช้อนโต๊ะ']
    });
  }

  // 4. น้ำยาบ้วนปาก (เปลือกข่อย)
  if (id === 'rec-1786682734945' || /บ้วนปาก|เปลือกข่อย|ช่องปาก|เหงือก/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#0F766E',
      accentColor: '#14B8A6',
      bgGradient: ['#F0FDFA', '#CCFBF1'],
      titleTh: 'น้ำยาบ้วนปาก สมุนไพรเปลือกข่อย',
      subtitleTh: 'ป้องกันกลิ่นปาก รักษาเหงือกอักเสบ ฟันสะอาดแข็งแรง',
      badgeTh: 'ตำรับอนามัยช่องปากสมุนไพรพื้นบ้าน',
      iconType: 'mouthwash_bark',
      primaryIngredients: ['เปลือกข่อยแห้ง 100 กรัม', 'น้ำสะอาด 2 ลิตร', 'เกลือสมุทร']
    });
  }

  // 5. ล้างพิษตับ (ขมิ้นชัน มะนาว น้ำมันมะกอก)
  if (id === 'rec-1786682374596' || /ล้างพิษตับ|ดีท็อกตับ|ตับ/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#C2410C',
      accentColor: '#F97316',
      bgGradient: ['#FFF7ED', '#FFEDD5'],
      titleTh: 'เครื่องดื่มสมุนไพร ล้างพิษตับ',
      subtitleTh: 'ขับล้างสารพิษตกค้าง เสริมการทำงานของตับและระบบย่อย',
      badgeTh: 'ตำรับฟื้นฟูสุขภาพตับจากธรรมชาติ',
      iconType: 'liver_detox',
      primaryIngredients: ['ขมิ้นชันผง', 'น้ำมะนาวสด', 'น้ำมันมะกอก Extra Virgin', 'น้ำผึ้ง', 'น้ำอุ่น']
    });
  }

  // 6. ผอมแห้งแรงน้อย (ข้าวสารคั่ว ยาบำรุงกำลัง)
  if (id === 'rec-1786682044746' || /ผอมแห้ง|แรงน้อย|ข้าวสารคั่ว/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#A16207',
      accentColor: '#EAB308',
      bgGradient: ['#FEFCE8', '#FEF08A'],
      titleTh: 'ยาบำรุงกำลัง แก้อาการผอมแห้งแรงน้อย',
      subtitleTh: 'เสริมสร้างกล้ามเนื้อ ฟื้นฟูเรี่ยวแรง บำรุงร่างกาย',
      badgeTh: 'สูตรข้าวสารคั่วโบราณบำรุงธาตุ',
      iconType: 'roasted_rice',
      primaryIngredients: ['ข้าวสารคั่วหอม 100 กรัม', 'พริกไทยดำ 1 ช้อนโต๊ะ', 'เกลือ', 'น้ำผึ้ง']
    });
  }

  // 7. แก้อาการนอนไม่หลับ (มะตูม บอระเพ็ด)
  if (id === 'rec-1786681769014' || /นอนไม่หลับ|หลับยาก|มะตูม.*บอระเพ็ด/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#4338CA',
      accentColor: '#6366F1',
      bgGradient: ['#EEF2FF', '#E0E7FF'],
      titleTh: 'ชาสมุนไพร แก้อาการนอนไม่หลับ',
      subtitleTh: 'ผ่อนคลายระบบประสาท ช่วยให้นอนหลับลึก สดชื่นกระปรี้กระเปร่า',
      badgeTh: 'ตำรับผ่อนคลายธาตุและบำรุงหัวใจ',
      iconType: 'sleep_tea',
      primaryIngredients: ['มะตูมแห้ง 1 ช้อนโต๊ะ', 'บอระเพ็ด 1 ช้อนโต๊ะ', 'ขมิ้น', 'พริกไทย', 'น้ำผึ้ง']
    });
  }

  // 8. เลิกบุหรี่ (มะนาวสด)
  if (id === 'rec-1786681516550' || /เลิกบุหรี่|บุหรี่/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#15803D',
      accentColor: '#22C55E',
      bgGradient: ['#F0FDF4', '#DCFCE7'],
      titleTh: 'สมุนไพรช่วยเลิกบุหรี่ (มะนาวสด)',
      subtitleTh: 'ลดความอยากนิโคติน ปรับต่อมรับรส ช่วยให้ไม่อยากสูบบุหรี่',
      badgeTh: 'วิธีธรรมชาติช่วยเลิกบุหรี่ได้ผลจริง',
      iconType: 'lime_smoking',
      primaryIngredients: ['มะนาวแป้นสด 1 ผลใหญ่ (หั่นเต๋า 8 ชิ้น)', 'น้ำอุ่นสะอาด 60 ซีซี']
    });
  }

  // 9. น้ำมันทาผิวหนัง สะเก็ดเงิน
  if (id === 'rec-1786683800377' || /สะเก็ดเงิน|ผิวหนัง|ทาผิว/.test(name + desc)) {
    return generateHerbArtworkSvg({
      themeColor: '#065F46',
      accentColor: '#10B981',
      bgGradient: ['#ECFDF5', '#D1FAE5'],
      titleTh: 'น้ำมันสมุนไพรทาผิวหนัง (สูตรสะเก็ดเงิน)',
      subtitleTh: 'บรรเทาอาการผื่นคัน สะเก็ดเงิน สมานแผลผิวหนังเรื้อรัง',
      badgeTh: 'สมุนไพรสกัดเย็น ๕ ชนิดบริสุทธิ์',
      iconType: 'psoriasis_oil',
      primaryIngredients: ['ใบย่านาง', 'ใบฟ้าทะลายโจร', 'ใบสะเดา', 'ใบบอระเพ็ด', 'ขมิ้นชัน', 'น้ำมันมะพร้าว']
    });
  }

  // Category based defaults
  return generateHerbArtworkSvg({
    themeColor: '#15803D',
    accentColor: '#10B981',
    bgGradient: ['#F0FDF4', '#DCFCE7'],
    titleTh: recipeName || 'ตำรับยาสมุนไพรไทย',
    subtitleTh: shortDesc || 'ภูมิปัญญาการแพทย์แผนไทยเพื่อสุขภาพ',
    badgeTh: 'ตำรับยาสมุนไพรไทยมาตรฐาน',
    iconType: 'psoriasis_oil',
    primaryIngredients: ['สมุนไพรไทยธรรมชาติ 100%']
  });
}
