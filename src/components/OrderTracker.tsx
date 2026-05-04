import { useState } from 'react';
import { Search, Loader2, Package, Check, Truck } from 'lucide-react';
import { motion } from 'motion/react';

export default function OrderTracker() {
  const [orderId, setOrderId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleSearch = () => {
    if (!orderId) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowResult(true);
    }, 1500);
  };

  return (
    <section id="tracking" className="py-24 bg-white text-black border-b-2 border-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
          </div>

          <div className="relative min-h-[400px] flex items-center justify-center">
          </div>
        </div>
      </div>
    </section>
  );
}
