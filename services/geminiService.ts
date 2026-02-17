import { GoogleGenAI } from "@google/genai";

const getClient = (): GoogleGenAI => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key tidak ditemukan. Pastikan process.env.API_KEY sudah diatur.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateLoveLetter = async (
  name: string,
  qualities: string
): Promise<string> => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Buatkan sebuah surat cinta atau puisi pendek yang sangat romantis, manis, dan menyentuh hati khusus untuk Hari Valentine dalam Bahasa Indonesia.
      
      Penerima surat: ${name}
      Hal yang aku suka dari dia: ${qualities}
      
      Gunakan gaya bahasa yang puitis namun tetap bisa dimengerti (sedikit santai/kasual boleh jika cocok). Buatlah terasa personal. Jangan terlalu panjang, maksimal 150 kata.`,
    });

    return response.text || "Gagal membuat surat cinta. Coba lagi ya!";
  } catch (error) {
    console.error("Error generating love letter:", error);
    return "Maaf, sepertinya AI sedang grogi. Coba lagi nanti ya!";
  }
};
