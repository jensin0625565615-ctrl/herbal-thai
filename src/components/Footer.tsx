import React from 'react';
import { Leaf, ShieldAlert, PhoneCall, ExternalLink, Heart, BookOpen } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1C2D20] text-emerald-100 border-t border-emerald-900/60 mt-16">
      {/* Top Banner Notice */}
      <div className="bg-[#263238] border-b border-slate-700/60 py-4 px-4 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#C8A951] shrink-0" />
            <span>
              <strong>ข้อจำกัดความรับผิดชอบ:</strong> ข้อมูลสมุนไพรใช้เพื่อการศึกษาและการอนุรักษ์ภูมิปัญญาพื้นบ้านเท่านั้น ห้ามใช้ทดแทนคำวินิจฉัยหรือการรักษาจากแพทย์
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0 text-amber-300">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>สายด่วนเจ็บป่วยฉุกเฉิน 1669 | กรมการแพทย์แผนไทย 02-591-7007</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Branding */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#2E7D32] flex items-center justify-center text-[#C8A951] border border-emerald-500/30">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-bold text-white text-base leading-tight">
                คลังข้อมูลตำรับยาสมุนไพรไทย
              </span>
            </div>
            <p className="text-xs text-emerald-300/80 leading-relaxed">
              ฐานข้อมูลตำรับยาสมุนไพรไทย รวบรวมข้อมูลสรรพคุณ วิธีทำ วิธีรับประทาน ข้อควรระวัง และแหล่งอ้างอิงอย่างเป็นระบบเพื่อประชาชนและผู้สนใจ
            </p>
            <div className="text-[11px] text-amber-200/90 pt-1">
              เวอร์ชันระบบ 2.0 (Responsive Web Standard)
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 text-[#C8A951] uppercase tracking-wider">
              เมนูหลัก
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  • หน้าหลัก (Home)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('recipes')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  • ตำรับสมุนไพรทั้งหมด
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('categories')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  • หมวดหมู่สมุนไพร
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  • เกี่ยวกับระบบและหลักเกณฑ์
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin')}
                  className="hover:text-white transition-colors cursor-pointer text-emerald-300"
                >
                  • ระบบบริหารจัดการ (Admin Dashboard)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Standards & Principles */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 text-[#C8A951] uppercase tracking-wider">
              หลักเกณฑ์ข้อมูลสมุนไพร
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200/90">
              <li className="flex items-start gap-1.5">
                <span className="text-[#C8A951]">•</span>
                <span>ระบุแหล่งอ้างอิงตำรับยาทุกรายการ</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#C8A951]">•</span>
                <span>แสดงข้อห้ามและข้อควรระวังชัดเจน</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#C8A951]">•</span>
                <span>ผ่านการตรวจสอบข้อมูลโดยผู้เชี่ยวชาญ</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#C8A951]">•</span>
                <span>ไม่แอบอ้างหรือโฆษณาเกินสรรพคุณจริง</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Reference Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 text-[#C8A951] uppercase tracking-wider">
              หน่วยงานและแหล่งอ้างอิง
            </h4>
            <ul className="space-y-2 text-xs text-emerald-200/90">
              <li>
                <a
                  href="https://dtam.moph.go.th"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3 h-3 text-emerald-400" />
                  <span>กรมการแพทย์แผนไทยและการแพทย์ทางเลือก</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.fda.moph.go.th"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3 h-3 text-emerald-400" />
                  <span>สำนักงานคณะกรรมการอาหารและยา (อย.)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.moph.go.th"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3 h-3 text-emerald-400" />
                  <span>กระทรวงสาธารณสุข</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-emerald-900/80 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-400/80 gap-3">
          <p>© 2026 คลังข้อมูลตำรับยาสมุนไพรไทย (Thai Herbal Knowledge Center). All rights reserved.</p>
          <div className="flex items-center gap-1 text-emerald-300">
            <span>อนุรักษ์และเผยแพร่ภูมิปัญญาไทยด้วยใจ</span>
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
          </div>
        </div>
      </div>
    </footer>
  );
};
