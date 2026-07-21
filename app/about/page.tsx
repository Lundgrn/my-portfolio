export default function About() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 flex flex-col items-center">
      <div className="max-w-2xl w-full mb-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors text-sm font-medium"
        >
          ← Back home
        </a>
      </div>

      <div className="max-w-2xl w-full">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-zinc-900">
          About me
        </h1>
        <p className="text-lg text-zinc-600 leading-relaxed">
          Write something about yourself here.
        </p>
      </div>
    </main>
  );
}
