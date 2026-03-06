export default function About() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white shadow-xl rounded-xl p-10 max-w-xl text-center">

        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Tentang Saya
        </h1>

        <p className="text-gray-600 mb-6">
          Halo! Nama saya Aulia Ihsan.  
          Saya adalah mahasiswa yang sedang mempelajari
          pengembangan web menggunakan Next.js.
        </p>

        <p className="text-gray-600 mb-8">
          Website ini dibuat sebagai latihan membuat aplikasi web modern
          menggunakan framework React yaitu Next.js.
        </p>

        <a href="/">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Kembali ke Home
          </button>
        </a>

      </div>

    </main>
  );
}