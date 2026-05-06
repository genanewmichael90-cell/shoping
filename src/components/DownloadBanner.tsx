import { Download } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';
import { motion } from 'motion/react';

export default function DownloadBanner() {
  const { canInstall, install } = usePWA();

  if (!canInstall) return null;

  return (
    <section className="px-4 py-12 bg-slate-900 -mx-4 mt-8">
      <div className="max-w-[280px] mx-auto text-center flex flex-col items-center">
        <div className="h-16 w-16 bg-crete-blue rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-crete-blue/40 mb-4 animate-bounce">
          <Download size={32} />
        </div>
        <h4 className="text-white font-bold text-xl leading-tight mb-2 serif">Shop better on our App</h4>
        <p className="text-slate-400 text-sm mb-8">Get exclusive deals and track your Cretan treasures in real-time.</p>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={install}
          className="w-full bg-crete-blue text-white font-bold py-4 rounded-2xl shadow-lg shadow-crete-blue/20 uppercase tracking-[0.2em] text-[10px]"
        >
          Download App Now
        </motion.button>
        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-6">Available for Android & iOS</p>
      </div>
    </section>
  );
}
