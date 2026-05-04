import { motion } from 'motion/react';
import { MessageSquare, Instagram } from 'lucide-react';

const products = [
  "Rubber Stamp",
  "Poly Stamp",
  "Flash Stamp",
  "Pre-inked Stamp",
  "NSP Stamp",
  "Company Seal",
  "Common Seal",
  "Doctors Seal",
  "Engineer’s Seal",
  "Mini Date Stamp",
  "Stock Stamp",
  "Temporary Stamp"
];

const WHATSAPP_LINK = "https://wa.me/message/M44ARMOCN6XPJ1";
const INSTAGRAM_LINK = "https://www.instagram.com/radcographics";

export default function ProductList() {
  return (
    <section id="products" className="py-24 bg-white border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center">
          <h2 className="text-6xl md:text-7xl font-black mb-4 uppercase tracking-tighter">Stamps & Seals</h2>
          <div className="w-32 h-3 bg-brand-red mx-auto mb-8" />
          <p className="text-gray-500 font-black uppercase tracking-widest text-xs">Official Inventory Log</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid gap-4">
            {products.map((product, index) => (
              <motion.div
                key={product}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group flex flex-col md:flex-row md:items-center border-2 border-black p-6 hover:border-brand-red transition-all gap-6 bg-white"
              >
                <div className="flex items-center flex-grow">
                  <span className="text-2xl font-black mr-6 opacity-20 group-hover:opacity-100 group-hover:text-brand-red transition-all w-12 shrink-0">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-2xl font-black uppercase tracking-tight">
                    {product}
                  </span>
                </div>
                
                <div className="flex gap-2">
                  <a 
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-brand-red transition-all whitespace-nowrap"
                  >
                    <MessageSquare size={14} />
                    WhatsApp
                  </a>
                  <a 
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 border-2 border-black text-black text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all whitespace-nowrap"
                  >
                    <Instagram size={14} />
                    Instagram
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
