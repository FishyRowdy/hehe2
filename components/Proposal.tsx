import React, { useState } from 'react';
import { Heart, Frown } from 'lucide-react';

interface ProposalProps {
  onAccept: () => void;
}

const Proposal: React.FC<ProposalProps> = ({ onAccept }) => {
  const [noBtnPosition, setNoBtnPosition] = useState<{ top: string; left: string } | null>(null);
  const [hoverCount, setHoverCount] = useState(0);

  const handleNoHover = () => {
    setHoverCount((prev) => prev + 1);
    const randomTop = Math.floor(Math.random() * 80) + 10; // 10% to 90%
    const randomLeft = Math.floor(Math.random() * 80) + 10;
    setNoBtnPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
  };

  const getNoButtonText = () => {
    const texts = [
      "Enggak ah",
      "Yakin?",
      "Coba pikir lagi",
      "Jangan gitu dong",
      "Jahat banget :(",
      "Salah tombol woy!",
      "Hati aku sakit...",
      "Please...",
    ];
    return texts[Math.min(hoverCount, texts.length - 1)];
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4">
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl max-w-lg w-full border border-pink-100">
        <div className="mb-6 animate-bounce">
          <img 
            src="https://media.tenor.com/K2s46_o7QZAAAAAj/mocha-bear-hearts.gif" 
            alt="Cute Bear" 
            className="w-48 h-48 mx-auto rounded-full object-cover"
          />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-rose-600 mb-6 font-handwriting">
          Maukah Kamu Jadi Valentine-ku?
        </h1>
        
        <p className="text-gray-600 mb-10 text-lg">
          Hari ini spesial, tapi bakal lebih spesial kalau ada kamu. 🌹
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 h-32 relative">
          <button
            onClick={onAccept}
            className="px-8 py-3 bg-rose-500 hover:bg-rose-600 text-white text-xl font-bold rounded-full shadow-lg transform transition hover:scale-110 flex items-center gap-2"
          >
            <Heart className="fill-current" />
            Mau Banget!
          </button>

          <button
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            style={noBtnPosition ? { position: 'fixed', top: noBtnPosition.top, left: noBtnPosition.left, transition: 'all 0.3s ease' } : {}}
            className="px-8 py-3 bg-gray-300 hover:bg-gray-400 text-gray-700 text-xl font-bold rounded-full shadow-md flex items-center gap-2"
          >
            {hoverCount > 0 && <Frown />}
            {getNoButtonText()}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Proposal;