import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Camera, Music, Mail } from 'lucide-react';

const Celebration: React.FC = () => {
  // Data foto dan caption
  const memories = [
    {
      url: "https://cdn.discordapp.com/attachments/727937359420719184/1473170147127591106/IMG_20260217_111157_259.jpg?ex=69953c1d&is=6993ea9d&hm=46f94026ddd1fe271d4bcc40c3b249ae3e2f94c6d07afa4a32563ee513e7ba9c&",
      caption: "ini kahh ncip lagi elegan elegannya???"
    },
    {
      url: "https://cdn.discordapp.com/attachments/727937359420719184/1473170147492757649/IMG_20260217_111157_260.jpg?ex=69953c1d&is=6993ea9d&hm=0a721aecea9723ec9ec0494905ef8d16fee0c42562698595df1b51103e9ded1d&",
      caption: "cewe proyek yg gw lek bgt nih"
    },
    {
      url: "https://cdn.discordapp.com/attachments/727937359420719184/1473170209581043722/IMG_20260217_111219_752.jpg?ex=69953c2c&is=6993eaac&hm=ed81dbcc2d10d68efb394a8aab4cad47559816c53b31b59dbbb5cbe42d79f13a",
      caption: "when ya date ama ncip"
    },
    {
      url: "https://cdn.discordapp.com/attachments/727937359420719184/1473170146787987629/IMG_20260217_111157_256.jpg?ex=69953c1d&is=6993ea9d&hm=44c3f68f6cf42d9b1a422fe51cd35e74651733e3594b3bd6c04a40cff3988d79&",
      caption: "iya lucu tolong jangan di lucu lucuin mukanya ya"
    },
  ];

  useEffect(() => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-10 flex flex-col items-center min-h-screen py-12 px-4">
      <div className="text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold text-rose-600 mb-4 font-handwriting drop-shadow-sm">
          Yeyyy kapan lagii di acc sama ncip yg lucu
        </h1>
        <p className="text-xl md:text-2xl text-rose-800 font-medium mb-8 max-w-2xl mx-auto leading-relaxed">
          Makacih ea dah mau jadi my valentine . besok-besok aku jadiin kamu my bini aja biar kamu ga sedih galau mulu gmna? ❤️❤️💕💕
        </p>
        
        <div className="flex justify-center mb-12">
            <img 
                src="https://media.tenor.com/gUiu1zyxfzYAAAAj/bear-kiss-bear-kisses.gif" 
                alt="Celebration Kiss" 
                className="rounded-2xl shadow-2xl border-4 border-white w-64 md:w-80"
            />
        </div>
      </div>

      {/* Letter Box Statis */}
      <div className="mt-8 bg-white/90 backdrop-blur-md rounded-xl shadow-xl p-8 max-w-2xl w-full border-2 border-rose-200 relative transform rotate-1 hover:rotate-0 transition duration-300">
         <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-rose-500 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md ring-4 ring-rose-50">
            <Mail size={20} />
         </div>
         
         <div className="text-center mt-2">
            <h2 className="text-2xl font-bold text-rose-600 font-handwriting mb-4">Dari pisi yang ganteng anjay.</h2>
            <div className="text-gray-700 font-handwriting text-xl md:text-2xl leading-relaxed space-y-4">
                <p>Happy valentine nathh walaupun telat 3 harii gapapa karna kamu tidak balas-balas gweh fine.</p>
                <p>intinyaa nathh jangan sedih terus yaaa . nath harus movee on tapi jangan move on sama yg aneh aneh lagii.</p>
                <p>kalo nath sedih lagi karna nt lagi ntt lagi, mending gw jadiin nath my binii, intinya nath semangat terus kerjanya yaaa lup lup nath❤️❤️💕💕</p>
            </div>
         </div>
      </div>

      <div className="mt-16 w-full max-w-6xl">
        <div className="flex items-center gap-2 mb-8 justify-center">
            <Camera className="text-rose-500" />
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 font-handwriting">Ohh ini foto nath yang lucu lucu❤️</h3>
        </div>
        
        {/* Grid 4 Gambar dengan Caption */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4">
           {memories.map((memory, i) => (
               <div key={i} className="group relative bg-white p-3 pb-8 rounded-sm shadow-xl transform transition duration-500 hover:scale-105 hover:-rotate-1 hover:z-10 flex flex-col border border-gray-100">
                   {/* Frame Foto */}
                   <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100 mb-4 border border-gray-200">
                       <img 
                        src={memory.url} 
                        alt={`Kenangan ${i + 1}`} 
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                   </div>
                   
                   {/* Caption Tulisan Tangan */}
                   <div className="px-2 text-center flex-grow flex items-center justify-center">
                       <p className="text-gray-700 font-handwriting text-xl md:text-2xl leading-snug transform -rotate-1 group-hover:rotate-0 transition duration-300">
                        {memory.caption}
                       </p>
                   </div>
                   
                   {/* Hiasan Pin/Tape (Opsional visual) */}
                   <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-rose-100/80 rounded-full blur-sm opacity-50"></div>
               </div>
           ))}
        </div>
        
        <p className="text-center text-gray-500 mt-10 italic">
            "Tiap foto ada ceritanya sendiri yaa. tapi cerita favorit gweh ya kalo idup bareng sama ncip"
        </p>
      </div>

      <footer className="mt-20 text-rose-400 text-sm font-medium flex items-center gap-1">
        <Music size={14} />
        Dibuat dengan penuh cinta untukmu
      </footer>
    </div>
  );
};

export default Celebration;