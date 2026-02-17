import React, { useState } from 'react';
import { generateLoveLetter } from '../services/geminiService';
import { Sparkles, Send, Loader2 } from 'lucide-react';

const AILetter: React.FC = () => {
  const [name, setName] = useState('');
  const [reason, setReason] = useState('');
  const [letter, setLetter] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!name.trim() || !reason.trim()) return;
    
    setLoading(true);
    setLetter('');
    try {
      const result = await generateLoveLetter(name, reason);
      setLetter(result);
    } catch (e) {
      setLetter("Maaf, gagal membuat surat. Coba lagi ya!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8 max-w-2xl w-full border border-pink-200 mt-12">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100 text-rose-500 mb-4">
          <Sparkles size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Kirim Surat Cinta AI 💌</h2>
        <p className="text-gray-500 mt-2">
          Bingung mau ngomong apa? Biarkan AI Google Gemini yang merangkai kata-kata manis buat dia.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nama Panggilan Dia</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition"
            placeholder="Contoh: Sayang, Beb, Ayang"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Apa yang bikin kamu sayang banget?</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition h-24 resize-none"
            placeholder="Contoh: Senyumnya manis, selalu ada buat aku, sabar banget..."
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !name || !reason}
          className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 font-semibold text-white transition-all ${
            loading || !name || !reason
              ? 'bg-rose-300 cursor-not-allowed'
              : 'bg-rose-500 hover:bg-rose-600 shadow-md hover:shadow-lg transform hover:-translate-y-1'
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" />
              Sedang Merangkai Kata...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Buatkan Kata Puitis
            </>
          )}
        </button>
      </div>

      {letter && (
        <div className="mt-8 p-6 bg-rose-50 rounded-xl border border-rose-100 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
                Hasil Surat Cinta
            </div>
          <p className="whitespace-pre-wrap text-gray-800 italic leading-relaxed font-serif text-lg">
            "{letter}"
          </p>
        </div>
      )}
    </div>
  );
};

export default AILetter;