export default function NotFound() {
  return (
    <main className="max-w-lg mx-auto p-10">
      <h1 className="text-2xl font-bold">Kapsul belum tersedia</h1>
      <p className="my-4">
        Periksa kembali tautannya. Kapsul yang menunggu aktivasi belum dapat dibuka.
      </p>
      <a href="/orders" className="underline">
        Buat kapsul
      </a>
    </main>
  );
}
