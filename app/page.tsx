import React from 'react';
import { 
  Layout, 
  FileSpreadsheet, 
  CheckCircle, 
  MessageCircle, 
  Zap, 
  TrendingUp,
  Database,
  Smartphone
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

// --- DATA KONTEN (LEVEL UP) ---
const CONTENT = {
  brandName: "Customize All",
  // Headline yang menonjolkan DUA solusi sekaligus
  headline: "Jasa Pembuatan Website & Automasi Sistem Google Sheets",
  // Subheadline fokus pada BENEFIT bisnis
  subheadline: "Stop buang waktu dengan cara manual. Saya bangunkan Landing Page profesional untuk marketing Anda, sekaligus merapikan pembukuan operasional dengan Google Sheets otomatis.",
  whatsapp: "https://wa.me/6285883278505",
  images: {
    hero: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop", 
    webService: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1000&auto=format&fit=crop", 
    sheetService: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" 
  }
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* --- NAVBAR (Tanpa Tombol) --- */}
      <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            {CONTENT.brandName}
          </div>
          {/* Hanya teks branding sederhana, tidak ada tombol */}
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Digital Solutions
          </span>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
        
        {/* --- HERO SECTION (Satu-satunya Tombol Ada Di Sini) --- */}
        <section className="mb-24 text-center max-w-4xl mx-auto animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-6 border border-indigo-100">
            <Zap size={12} className="fill-indigo-700" />
            <span>Fast, Custom & Reliable</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight text-slate-900">
            Customize <span className="text-indigo-600">Website</span> & <br className="hidden md:block"/>
            <span className="text-violet-600">Google Sheets System</span>
          </h1>
          
          <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            {CONTENT.subheadline}
          </p>

          {/* --- THE ONE AND ONLY BUTTON --- */}
          <div className="flex justify-center">
            <Link 
              href={CONTENT.whatsapp}
              className="inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-600 hover:scale-105 transition-all shadow-xl shadow-indigo-200 ring-4 ring-slate-100"
            >
              <MessageCircle size={20} />
              Konsultasi Project Via WhatsApp
            </Link>
          </div>
        </section>

        {/* --- BENTO GRID SERVICES (Konten Lebih Detail) --- */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          
          {/* Card 1: Website Service (Detail Teknis & Bisnis) */}
          <div className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row">
            <div className="p-8 pb-0 md:pb-8 flex-1 z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                  <Layout size={24} />
                </div>
                <h3 className="text-2xl font-bold">Landing Page High-Convert</h3>
              </div>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                Saya tidak menggunakan template pasaran. Website Anda dirancang khusus untuk mengubah pengunjung menjadi pembeli. Ringan, cepat, dan profesional.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                  <Smartphone size={16} className="text-indigo-500" /> Tampilan Mobile-First (Rapi di HP)
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                  <Zap size={16} className="text-indigo-500" /> Loading Ultra Cepat (Next.js)
                </div>
              </div>
            </div>
            <div className="relative h-48 md:h-auto md:w-1/3 bg-slate-100">
               <Image 
                src={CONTENT.images.webService} 
                alt="Web Design"
                fill
                className="object-cover opacity-90 group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Card 2: Google Sheets (Studi Kasus Nyata) */}
          <div className="group relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-sm hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-300">
             <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-indigo-900 z-0" />
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="p-2 bg-white/10 w-fit rounded-lg mb-4 backdrop-blur-sm">
                <FileSpreadsheet size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Sistem Automasi Data</h3>
              <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                Cocok untuk UMKM & Bisnis. Saya ubah spreadsheet manual jadi aplikasi mini.
              </p>
              
              {/* List Contoh Project agar customer paham */}
              <ul className="text-xs text-indigo-100 space-y-2 mb-4 border-t border-white/10 pt-4">
                <li className="flex gap-2"><CheckCircle size={12}/> Dashboard Keuangan & Laba Rugi</li>
                <li className="flex gap-2"><CheckCircle size={12}/> Sistem Stock Opname & Gudang</li>
                <li className="flex gap-2"><CheckCircle size={12}/> Generator Invoice Otomatis</li>
              </ul>
            </div>
          </div>

          {/* Card 3: Why Me (Data Oriented) */}
          <div className="md:col-span-1 p-8 rounded-3xl bg-indigo-600 text-white flex flex-col justify-center shadow-lg shadow-indigo-200 hover:scale-[1.02] transition-transform">
             <div className="mb-4">
               <Database size={32} className="text-indigo-200 mb-2" />
               <h3 className="text-xl font-bold">Clean Code & Data</h3>
             </div>
             <p className="text-indigo-100 text-sm leading-relaxed">
               Struktur database yang rapi dan kodingan website yang bersih menjamin aset digital Anda awet jangka panjang.
             </p>
          </div>

           {/* Card 4: Target Audience (Tanpa Tombol, Fokus Informasi) */}
           <div className="md:col-span-2 p-8 rounded-3xl bg-white border border-slate-200 flex flex-col justify-center shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={20} className="text-indigo-600"/>
                <h3 className="text-xl font-bold">Siapa yang butuh jasa ini?</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <strong className="text-slate-900 block mb-1">Pemilik Bisnis / UMKM</strong>
                  Yang butuh pembukuan rapi tanpa beli software mahal.
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <strong className="text-slate-900 block mb-1">Personal Branding</strong>
                  Yang ingin portofolio online terlihat profesional dan bisa di-share di Bio IG/LinkedIn.
                </div>
              </div>
           </div>

        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center">
             <div className="font-bold text-lg text-slate-900 mb-2">{CONTENT.brandName}</div>
             <p className="text-slate-500 text-sm mb-6">Jasa Pembuatan Website & Google Sheet Automation.</p>
             <div className="text-xs text-slate-400">
               &copy; {new Date().getFullYear()} Customize All.
             </div>
        </div>
      </footer>

      {/* STICKY BUTTON SUDAH DIHAPUS SESUAI REQUEST */}

    </div>
  );
}