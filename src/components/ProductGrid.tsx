import { motion } from 'motion/react';

const categories = [
  {
    title: 'Traditional & Modern',
    description: 'Rubber, Poly, Flash, Sun, and Presto Stamps.',
    image: 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=600',
    tags: ['Rubber', 'Flash', 'Presto'],
    id: 'cat-traditional'
  },
  {
    title: 'Premium Brands',
    description: 'Specializing in Trodat, NSP, and Pre-inked options.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600',
    badge: 'Best Seller',
    tags: ['Trodat', 'Self-Inking'],
    id: 'cat-premium'
  },
  {
    title: 'Professional Seals',
    description: 'Company, Doctors, and Engineers seals with crisp embossing.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600',
    tags: ['Embossed', 'Official'],
    id: 'cat-seals'
  },
  {
    title: 'Specialty Items',
    description: 'Mini Date Stamps, Stock Stamps, and Temporary Stamps.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600',
    tags: ['Date Stamps', 'Temporary'],
    id: 'cat-specialty'
  }
];

export default function ProductGrid() {
  return (
    <section id="products" className="py-24 bg-white border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h2 className="text-6xl font-black mb-6 uppercase tracking-tighter">Precision Catalog</h2>
          <div className="w-24 h-2 bg-black mb-8" />
          <p className="text-gray-600 max-w-2xl font-bold text-lg leading-tight uppercase">
            Specialized performance stamping tools. Tested for impression quality. Fixed for longevity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col border-2 border-black p-6 hover:bg-gray-50 transition-all hover:translate-x-2 hover:-translate-y-2 hard-shadow-sm hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] bg-white"
              id={cat.id}
            >
              <div className="relative aspect-square overflow-hidden mb-6 border-2 border-black">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                {cat.badge && (
                  <div className="absolute top-0 right-0 bg-brand-red text-white text-[10px] font-black px-3 py-1 uppercase">
                    {cat.badge}
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-black text-black group-hover:text-brand-red mb-3 uppercase tracking-tighter transition-colors">
                {cat.title}
              </h3>
              <p className="text-xs font-bold text-gray-500 leading-snug uppercase mb-6 flex-grow">
                {cat.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-black/10">
                {cat.tags.map(tag => (
                  <span key={tag} className="text-[9px] font-black uppercase bg-black text-white px-2 py-0.5 tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
