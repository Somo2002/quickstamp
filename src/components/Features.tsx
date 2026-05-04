import { Clock, Shield, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const pillars = [
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'Same-day Processing',
    description: 'Orders placed before 2 PM are processed and shipped the same business day. We represent the "Quick" in our name.',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'Crisp Impression Quality',
    description: 'Precision-lasered rubber and high-grade inks ensure every impression is sharp, readable, and professional.',
    color: 'bg-rose-50 text-rose-600'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Durable Hardware',
    description: 'We stock genuine Trodat and NSP hardware designed for thousands of impressions without wear.',
    color: 'bg-amber-50 text-amber-600'
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 border-2 border-black divide-y-2 md:divide-y-0 md:divide-x-2 divide-black">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-12 hover:bg-gray-50 transition-colors group"
            >
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mb-8 group-hover:bg-brand-red transition-colors">
                {pillar.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">{pillar.title}</h3>
              <p className="text-gray-600 font-medium leading-snug">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats / Proof */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black divide-x-2 divide-black">
          {[
            { label: 'Active Clients', value: '15k+' },
            { label: 'Daily Shipments', value: '300+' },
            { label: 'Warranty', value: '3 Yrs' },
            { label: 'Impression Life', value: '10k+' }
          ].map((stat) => (
            <div key={stat.label} className="py-8 text-center bg-gray-50 uppercase tracking-widest font-black">
              <div className="text-2xl font-black mb-1">{stat.value}</div>
              <div className="text-[10px] text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
