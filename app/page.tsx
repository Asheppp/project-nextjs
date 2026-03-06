import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex flex-col items-center justify-center text-center p-6">
      
      <h1 className="text-5xl font-bold mb-6">
        Selamat Datang di Website Saya
      </h1>

      <p className="text-lg max-w-xl mb-8">
        Ini adalah project website sederhana yang dibuat menggunakan Next.js
        untuk tugas praktikum. Website ini memiliki halaman Home dan About.
      </p>

      <div className="flex gap-4">
        <a href="/about">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
            Tentang Saya
          </button>
        </a>

        <a href="https://nextjs.org">
          <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600">
            Pelajari Next.js
          </button>
        </a>
      </div>

    </main>
  );
}