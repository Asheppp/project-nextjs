export default function Profile() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      
      <div className="bg-white shadow-lg rounded-xl p-8 text-center max-w-md">
        
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          Profil Mahasiswa
        </h1>

        <p className="text-gray-700 mb-2">
          <b>Nama:</b> Aulia Fatihul Ihsan
        </p>

        <p className="text-gray-700 mb-2">
          <b>NIM:</b> 3.34.24.0.04
        </p>

        <p className="text-gray-700 mb-6">
          <b>Minat Topik Web:</b> Web Development & UI Design
        </p>

        <a href="/">
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            Kembali ke Home
          </button>
        </a>

      </div>

    </main>
  );
}