import HobbyBackground from "./components/HobbyBackground";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6">
      <HobbyBackground />
      <div className="relative z-10 max-w-2xl text-center -translate-y-48">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-zinc-900">
          Andreas
        </h1>
        <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
          Front-end developer and Linux tinkerer. I work in support by day,
          and spend my free time building things, breaking my Linux setup,
          and (usually) fixing it again.
        </p>
        <div className="flex justify-center gap-4">

            < a href="/about"
            className="inline-block rounded-full bg-emerald-400 text-zinc-900 px-6 py-3 font-medium hover:bg-emerald-300 transition-colors"
          >
            About me
          </a>

            < a href="/cv"
            className="inline-block rounded-full border border-emerald-400 text-emerald-600 px-6 py-3 font-medium hover:bg-emerald-400 hover:text-zinc-900 transition-colors"
          >
            View my CV
          </a>
        </div>
      </div>
    </main>
  );
}