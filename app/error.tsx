'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="p-10">
      <h1 className="font-bold">Layanan belum dapat diakses</h1>
      <p className="my-4">Coba lagi beberapa saat atau hubungi pengirim kapsul.</p>
      <button onClick={reset} className="underline cursor-pointer">
        Coba lagi
      </button>
    </main>
  );
}
