import React from 'react';
import {
  ShieldCheck,
  BookOpen,
  Award,
  Lock,
  HeartPulse,
  Users,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { HealthWarningBanner } from '../components/HealthWarningBanner';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-[#2E7D32] text-white p-6 sm:p-10 rounded-3xl shadow-md border border-emerald-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C8A951]/20 border border-[#C8A951]/40 rounded-full text-xs font-semibold text-[#C8A951]">
          <ShieldCheck className="w-4 h-4" />
          <span>ระบบสารสนเทศภูมิปัญญาสมุนไพรไทย</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          เกี่ยวกับคลังข้อมูลตำรับยาสมุนไพรไทย
        </h1>
        <p className="text-emerald-100 text-xs sm:text-sm max-w-3xl leading-relaxed">
          พัฒนายึดตามหลักเกณฑ์มาตรฐานข้อมูลเปิดภูมิปัญญาการแพทย์แผนไทย เพื่ออนุรักษ์ รวบรวม เผยแพร่ และบริหารจัดการข้อมูลตำรับยาสมุนไพรไทยอย่างถูกหลักวิชาการ มีความน่าเชื่อถือ ปลอดภัย และเป็นประโยชน์สูงสุดแก่ประชาชน
        </p>
      </div>

      <HealthWarningBanner />

      {/* Core Principles Section */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Award className="w-6 h-6 text-[#2E7D32]" />
          <span>หลักการสำคัญของระบบ (Core Principles)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 bg-[#F7F5EA] rounded-2xl border border-slate-200 space-y-2">
            <div className="font-bold text-[#2E7D32] flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>ข้อมูลจัดเก็บเป็นระบบและสืบค้นง่าย</span>
            </div>
            <p className="text-slate-600">
              จัดโครงสร้างข้อมูลแบบสอบทานได้ จำแนกตามชื่อสูตร ส่วนผสม วิธีปรุง วิธีใช้ สรรพคุณ และหมวดหมู่การรักษา
            </p>
          </div>

          <div className="p-4 bg-[#F7F5EA] rounded-2xl border border-slate-200 space-y-2">
            <div className="font-bold text-[#2E7D32] flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>ประชาชนทั่วไปเข้าถึงข้อมูลได้ฟรี</span>
            </div>
            <p className="text-slate-600">
              เปิดให้ประชาชนและผู้สนใจศึกษาอ่านข้อมูลตำรับยาที่ผ่านการอนุมัติเผยแพร่ได้โดยไม่มีค่าใช้จ่าย
            </p>
          </div>

          <div className="p-4 bg-[#F7F5EA] rounded-2xl border border-slate-200 space-y-2">
            <div className="font-bold text-[#2E7D32] flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>ควบคุมสิทธิ์การเพิ่ม/แก้ไข/ลบข้อมูล</span>
            </div>
            <p className="text-slate-600">
              เฉพาะผู้ดูแลระบบ ผู้เขียน (Editor) และผู้ตรวจสอบ (Reviewer) ที่ได้รับอนุญาตเท่านั้นที่จะสามารถจัดการข้อมูลได้
            </p>
          </div>

          <div className="p-4 bg-[#F7F5EA] rounded-2xl border border-slate-200 space-y-2">
            <div className="font-bold text-[#2E7D32] flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>ระบุแหล่งอ้างอิงชัดเจน</span>
            </div>
            <p className="text-slate-600">
              ทุกตำรับยามีการระบุแหล่งที่มา เช่น บัญชียาหลักแห่งชาติ ตำราแพทย์แผนไทย หรืองานวิจัยทางวิทยาศาสตร์
            </p>
          </div>
        </div>
      </div>

      {/* Admin Roles & Approval Workflow */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Users className="w-6 h-6 text-[#2E7D32]" />
          <span>ระดับสิทธิ์และการตรวจสอบข้อมูล (Roles & Approval Workflow)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-5 bg-amber-50 rounded-2xl border border-amber-200 space-y-2">
            <span className="bg-amber-200 text-amber-900 font-bold px-2.5 py-1 rounded-md text-xs inline-block">
              Super Admin
            </span>
            <h3 className="font-bold text-slate-900">ผู้ดูแลระบบสูงสุด</h3>
            <p className="text-slate-600 text-xs">
              สิทธิ์แบบครอบคลุม: สร้าง แก้ไข ลบ เผยแพร่ เก็บถาวร จัดการหมวดหมู่ และกำหนดสิทธิ์บัญชีผู้ดูแลระบบ
            </p>
          </div>

          <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
            <span className="bg-emerald-200 text-emerald-900 font-bold px-2.5 py-1 rounded-md text-xs inline-block">
              Editor
            </span>
            <h3 className="font-bold text-slate-900">เจ้าหน้าที่เรียบเรียง</h3>
            <p className="text-slate-600 text-xs">
              สิทธิ์สร้างและแก้ไขตำรับยา เมื่อสร้างแล้วรายการจะเข้าสู่สถานะ "รอตรวจสอบ (Pending Review)"
            </p>
          </div>

          <div className="p-5 bg-blue-50 rounded-2xl border border-blue-200 space-y-2">
            <span className="bg-blue-200 text-blue-900 font-bold px-2.5 py-1 rounded-md text-xs inline-block">
              Reviewer
            </span>
            <h3 className="font-bold text-slate-900">ผู้เชี่ยวชาญตรวจสอบ</h3>
            <p className="text-slate-600 text-xs">
              ตรวจสอบความถูกต้องทางวิชาการ อนุมัติการเผยแพร่ (Publish) หรือเก็บถาวร (Archive) ข้อมูลตำรับยา
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
