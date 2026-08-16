import React, { useState } from 'react';
import { HerbalCategory, HerbalRecipe } from '../types';
import { RecipeCard } from '../components/RecipeCard';
import { HealthWarningBanner } from '../components/HealthWarningBanner';
import {
  Search,
  BookOpen,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Layers,
  HeartPulse,
  Leaf,
  Activity
} from 'lucide-react';

interface HomePageProps {
  recipes: HerbalRecipe[];
  categories: HerbalCategory[];
  onSelectRecipe: (recipe: HerbalRecipe) => void;
  onNavigate: (tab: string, categoryId?: string) => void;
  onSearch: (query: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  recipes,
  categories,
  onSelectRecipe,
  onNavigate,
  onSearch
}) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
      onNavigate('recipes');
    }
  };

  const publishedRecipes = recipes.filter((r) => r.status !== 'archived');
  const latestRecipes = publishedRecipes.slice(0, 3);
  const popularRecipes = publishedRecipes.slice(1, 4).length > 0 ? publishedRecipes.slice(1, 4) : latestRecipes;

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1b5e20] via-[#2E7D32] to-[#133e16] text-white p-6 sm:p-12 shadow-xl border border-emerald-800">
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Leaf className="w-96 h-96 text-emerald-100" />
        </div>

        <div className="max-w-3xl space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C8A951]/20 border border-[#C8A951]/40 rounded-full text-xs font-semibold text-[#C8A951] backdrop-blur-xs">
            <ShieldCheck className="w-4 h-4" />
            <span>คลังข้อมูลภูมิปัญญาทางการแพทย์แผนไทยมาตรฐาน 2.0</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            คลังข้อมูลตำรับยาสมุนไพรไทย
          </h1>

          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed font-normal max-w-2xl">
            รวบรวมข้อมูลตำรับยาสมุนไพรไทยเพื่อการศึกษา การวิจัย และการเรียนรู้ รวบรวมสรรพคุณ วิธีทำ วิธีรับประทาน และข้อควรระวังไว้อย่างเป็นระบบพร้อมแหล่งอ้างอิงที่เชื่อถือได้
          </p>

          {/* Search Box in Hero */}
          <form onSubmit={handleSearchSubmit} className="pt-2">
            <div className="bg-white/95 p-2 rounded-2xl shadow-2xl border border-emerald-400/30 flex flex-col sm:flex-row items-center gap-2">
              <div className="relative flex-1 w-full flex items-center">
                <Search className="w-5 h-5 text-emerald-700 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="ค้นหาตำรับ สมุนไพร หรือสรรพคุณ... (เช่น ขมิ้นชัน, ฟ้าทะลายโจร, ท้องอืด)"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full bg-transparent text-slate-800 pl-11 pr-4 py-3 text-sm sm:text-base placeholder-slate-400 focus:outline-hidden"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-[#2E7D32] hover:bg-[#236327] text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <span>ค้นหาตำรับยา</span>
                <ArrowRight className="w-4 h-4 text-[#C8A951]" />
              </button>
            </div>
          </form>

          {/* Quick Category Chips */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-emerald-200 font-semibold">หมวดหมู่แนะนำ:</span>
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat.id}
                onClick={() => onNavigate('recipes', cat.id)}
                className="px-3 py-1 bg-emerald-900/60 hover:bg-emerald-800 text-emerald-100 rounded-lg border border-emerald-600/40 transition-colors cursor-pointer"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Prominent Health Warning Banner */}
      <HealthWarningBanner />

      {/* Section 1: ตำรับสมุนไพรล่าสุด */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#2E7D32]" />
              <span>ตำรับสมุนไพรล่าสุด</span>
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">ตำรับยาสมุนไพรไทยที่ได้รับการตรวจสอบและเผยแพร่ล่าสุด</p>
          </div>
          <button
            onClick={() => onNavigate('recipes')}
            className="text-xs sm:text-sm text-[#2E7D32] font-bold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>ดูทั้งหมด ({publishedRecipes.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              categories={categories}
              onSelect={onSelectRecipe}
            />
          ))}
        </div>
      </section>

      {/* Section 2: หมวดหมู่สมุนไพร */}
      <section className="space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-6 h-6 text-[#2E7D32]" />
              <span>หมวดหมู่สมุนไพร</span>
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">จัดกลุ่มตำรับยาตามระบบร่างกายและการรักษา</p>
          </div>
          <button
            onClick={() => onNavigate('categories')}
            className="text-xs sm:text-sm text-[#2E7D32] font-bold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>ดูทุกหมวดหมู่</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {categories.slice(0, 10).map((cat) => (
            <button
              key={cat.id}
              onClick={() => onNavigate('recipes', cat.id)}
              className="p-4 rounded-2xl bg-[#F7F5EA] hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-400 text-left transition-all duration-300 group cursor-pointer flex flex-col justify-between h-32"
            >
              <div className="p-2.5 rounded-xl bg-white text-[#2E7D32] w-fit shadow-xs group-hover:scale-110 transition-transform">
                <Leaf className="w-5 h-5 text-[#2E7D32]" />
              </div>
              <div>
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#2E7D32] line-clamp-1">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {cat.recipe_count || 0} ตำรับ
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: ตำรับยอดนิยม */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <HeartPulse className="w-6 h-6 text-[#2E7D32]" />
              <span>ตำรับยาสมุนไพรยอดนิยม</span>
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">ตำรับยาสมุนไพรประจำบ้านที่ใช้บ่อยในชีวิตประจำวัน</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              categories={categories}
              onSelect={onSelectRecipe}
            />
          ))}
        </div>
      </section>

      {/* Section 4: ข้อควรรู้ก่อนใช้สมุนไพร */}
      <section className="bg-gradient-to-r from-emerald-900 to-[#1C2D20] text-white p-6 sm:p-10 rounded-3xl shadow-md space-y-6">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-[#C8A951]" />
            <span>หลักการใช้งานสมุนไพรไทยอย่างปลอดภัย</span>
          </h2>
          <p className="text-emerald-200 text-xs sm:text-sm">ข้อควรปฏิบัติเพื่อการใช้สมุนไพรไทยอย่างมีประสิทธิภาพและปลอดภัย</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-[#C8A951] text-slate-900 font-bold flex items-center justify-center text-sm">
              1
            </div>
            <h3 className="font-bold text-white text-sm">ตรวจสอบขนาดและสัดส่วน</h3>
            <p className="text-emerald-100/80 leading-relaxed text-xs">
              รับประทานและใช้ตามปริมาณที่กำหนดในตำรับยา ห้ามปรับขนาดเองโดยไม่ผ่านการปรึกษาผู้เชี่ยวชาญ
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-[#C8A951] text-slate-900 font-bold flex items-center justify-center text-sm">
              2
            </div>
            <h3 className="font-bold text-white text-sm">ระวังข้อห้ามและอาการแพ้</h3>
            <p className="text-emerald-100/80 leading-relaxed text-xs">
              อ่านข้อห้ามใช้และกลุ่มเสี่ยง (หญิงตั้งครรภ์ ผู้ป่วยโรคตับ/ไต) และสังเกตอาการแพ้ เช่น ผื่นคัน แน่นหน้าอก
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-[#C8A951] text-slate-900 font-bold flex items-center justify-center text-sm">
              3
            </div>
            <h3 className="font-bold text-white text-sm">อ้างอิงจากแหล่งที่เชื่อถือได้</h3>
            <p className="text-emerald-100/80 leading-relaxed text-xs">
              เลือกใช้ตำรับยาที่มีแหล่งอ้างอิงจากบัญชียาหลักแห่งชาติ หรือตำราแพทย์แผนไทยที่ได้รับการรับรอง
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
