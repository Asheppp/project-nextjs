export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex flex-col items-center justify-center text-center p-6">

      <h1 className="text-5xl font-bold mb-6">
        Hello Semuanya
      </h1>

      <p className="mb-8 max-w-xl">
        Ini adalah website sederhana menggunakan Next.js
        untuk tugas praktikum Web Development.
      </p>

      <div className="flex gap-4">

        <a href="/profile">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
            Lihat Profile
          </button>
        </a>

        <a href="/about">
          <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600">
            About
          </button>
        </a>

      </div>

    </main>
  );
}