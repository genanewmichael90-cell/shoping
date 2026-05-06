import { X, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { usePWA } from '../hooks/usePWA';

export default function InstallPrompt() {
  const { canInstall, install } = usePWA();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (canInstall) {
      setIsVisible(true);
    }
  }, [canInstall]);

  const handleInstall = async () => {
    await install();
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-20 left-4 right-4 z-50 p-4 bg-slate-900 text-white rounded-[24px] shadow-2xl flex items-center justify-between border border-white/10"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-crete-blue rounded-xl flex items-center justify-center text-white">
              <Download size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xs">CreteShop App</span>
              <span className="text-[10px] text-slate-400">Download to your phone</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={handleInstall}
              className="bg-white text-slate-900 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-transform active:scale-95"
            >
              Download
            </button>
            <button 
              onClick={() => setIsVisible(false)}
              className="h-8 w-8 text-white/40 flex items-center justify-center"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
