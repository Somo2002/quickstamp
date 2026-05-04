import { useState } from 'react';
import { Upload, Type, Eye, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Customizer() {
  const [text, setText] = useState('');
  const [stampType, setStampType] = useState('self-inking');

  return (
    <section id="customizer" className="py-24 bg-white border-b-2 border-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-6xl font-black text-black mb-8 uppercase tracking-tighter">Craft Your Mark</h2>
            <div className="w-16 h-2 bg-brand-red mb-10" />
            
            <div className="space-y-12">
            </div>
          </div>

          {/* Preview Window */}
          <div className="lg:sticky lg:top-32 lg:pb-10">
          </div>
        </div>
      </div>
    </section>
  );
}
