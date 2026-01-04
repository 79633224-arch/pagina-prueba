
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center px-6">
      <main className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl max-w-3xl w-full p-10 text-center">
        
        {/* Título */}
        <h1 className="text-5xl font-extrabold text-blue-900 mb-4">
          Hola, soy <span className="text-indigo-600">Alessandro</span> 👋
        </h1>

        {/* Subtítulo */}
        <p className="text-lg text-blue-600 mb-8">
          Me gusta programar, crear cosas cool y aprender todos los días 🚀
        </p>

        {/* Tarjeta */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-6 text-white mb-8">
          <h2 className="text-2xl font-bold mb-2">
            🔥 Hermanos Ching
          </h2>
          <p className="text-black/90">
            Si te gusta el contenido de tecnología, programación y buenas ideas,
            este canal es para ti. XD
          </p>
        </div>

        {/* Botón */}
        <button className="px-8 py-4 rounded-full bg-black text-white font-semibold text-lg hover:bg-gray-800 transition">
          Suscribirse 💖
        </button>

        {/* Footer */}
        <p className="mt-8 text-sm text-gray-500">
          Hecho con Next.js y mucho estilo 😎
        </p>
      </main>
    </div>
  );
}
