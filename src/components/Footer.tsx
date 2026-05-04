import { Stamp, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/20 pb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
                <div className="bg-white p-2">
                  <Stamp className="text-black w-6 h-6" />
                </div>
                <span className="text-2xl font-black tracking-tighter text-white uppercase">
                  QUICK STAMP
                </span>
            </div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-loose mb-8">
              Precision-engineered stamps and official seals. High-speed delivery infrastructure. Established 2012.
            </p>
            <div className="flex gap-4">
                <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                    <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                    <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                    <Twitter size={20} />
                </a>
            </div>
          </div>

          <div>
            <h4 className="text-gray-500 font-black mb-8 uppercase tracking-widest text-[10px]">Catalog Inventory</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-brand-red transition-colors">Rubber Stamps</a></li>
              <li><a href="#products" className="hover:text-brand-red transition-colors">Flash Stamps</a></li>
              <li><a href="#seals" className="hover:text-brand-red transition-colors">Embossing Seals</a></li>
              <li><a href="#tracking" className="hover:text-brand-red transition-colors">Sun Stamps</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-500 font-black mb-8 uppercase tracking-widest text-[10px]">Supply Chain</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gray-400 shrink-0" />
                <span>CENTRAL HUB: 124 OFFICE PARK RD</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gray-400 shrink-0" />
                <span>+1 (555) 234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gray-400 shrink-0" />
                <span>ORDERS@QUICKSTAMP.PRO</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-500 font-black mb-8 uppercase tracking-widest text-[10px]">Operation Hours</h4>
            <div className="space-y-4 text-xs font-bold uppercase tracking-widest">
              <div className="flex justify-between">
                <span className="text-gray-400">MON - FRI</span>
                <span>09:00 - 18:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">SATURDAY</span>
                <span>10:00 - 14:00</span>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10 uppercase italic text-[10px] text-gray-500">
                Live order tracker active 24/7.
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">
            © 2026 QUICK STAMP GLOBAL. INDUSTRIAL GRADE IMPRESSIONS.
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-brand-red">Privacy</a>
            <a href="#" className="hover:text-brand-red">Terms</a>
            <a href="#" className="hover:text-brand-red">Refunds</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
