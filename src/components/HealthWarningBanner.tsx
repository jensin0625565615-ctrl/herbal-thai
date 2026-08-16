import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';

interface Props {
  compact?: boolean;
}

export const HealthWarningBanner: React.FC<Props> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-3 text-xs flex items-center gap-2.5 shadow-xs">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        <span>
          <strong>คำเตือนสุขภาพ:</strong> ข้อมูลในระบบจัดทำเพื่อการศึกษา ไม่ควรใช้แทนคำแนะนำจากแพทย์หรือผู้เชี่ยวชาญ และควรปรึกษาแพทย์ก่อนใช้สมุนไพรทุกครั้ง
        </span>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-l-4 border-amber-500 rounded-2xl p-4 sm:p-5 shadow-sm text-slate-800 my-4">
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="p-2.5 bg-amber-100/80 rounded-xl text-amber-700 shrink-0 mt-0.5">
          <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div className="space-y-1.5 text-sm sm:text-base leading-relaxed">
          <h4 className="font-semibold text-amber-900 flex items-center gap-2 text-sm sm:text-base">
            ข้อควรรู้สำคัญก่อนใช้ตำรับยาสมุนไพรไทย
          </h4>
          <p className="text-slate-700 text-xs sm:text-sm">
            ข้อมูลในระบบนี้จัดทำขึ้นเพื่อเป็นคลังความรู้และการศึกษาเกี่ยวกับตำรับยาสมุนไพรไทยเท่านั้น <strong>ไม่สามารถใช้ทดแทนคำวินิจฉัยหรือคำแนะนำทางการแพทย์จากแพทย์แผนปัจจุบัน หรือแพทย์แผนไทยผู้มีใบประกอบวิชาชีพได้</strong>
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-amber-800 font-medium">
            <span className="flex items-center gap-1">
              • ควรตรวจสอบข้อห้ามและอาการแพ้ก่อนใช้
            </span>
            <span className="flex items-center gap-1">
              • หญิงตั้งครรภ์/ให้นมบุตร และผู้มีโรคประจำตัวควรปรึกษาแพทย์
            </span>
            <span className="flex items-center gap-1">
              • ระวังปฏิกิริยาร่วมกับยาประจำ
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
