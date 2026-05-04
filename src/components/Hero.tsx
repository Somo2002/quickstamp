import { motion } from 'motion/react';
import { ArrowRight, Clock, Shield, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-0 items-stretch min-h-[700px]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-7 p-10 lg:p-16 flex flex-col justify-center"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="bg-brand-red text-white text-[10px] font-black px-2 py-1 uppercase">Ready in 24 Hours</span>
            </div>
            
            <h1 className="text-[50px] leading-tight font-black uppercase tracking-tighter mb-8">
              CUSTOM STAMPS<br />
              & SEALS DELIVERED<br />
              <span className="text-brand-red">AT SPEED.</span>
            </h1>
            
            <p className="text-xl font-normal max-w-md mb-10 text-gray-700 leading-tight" style={{ fontFamily: 'Times New Roman, serif' }}>
              High-quality Rubber, Flash, and Pre-inked stamps tailored for businesses, doctors, and engineers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/message/M44ARMOCN6XPJ1"
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white px-10 py-6 font-black uppercase text-sm tracking-widest hover:bg-brand-red transition-colors text-center"
                id="hero-cta-primary"
              >
                Order Your Stamp Now
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 bg-gray-50 flex flex-col"
          >
            <div className="flex-grow flex items-center justify-center p-10">
            </div>
            
            <div className="p-10 grid grid-cols-3 gap-6 text-center bg-white">
              {[
                { n: '01', l: 'Same-day\nProcessing' },
                { n: '02', l: 'Crisp\nImpression' },
                { n: '03', l: 'Durable\nHardware' }
              ].map((item) => (
                <div key={item.n} className="flex flex-col items-center">
                  <div className="text-3xl font-black mb-1">{item.n}</div>
                  <div className="text-[10px] font-black uppercase leading-tight whitespace-pre-line">{item.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
