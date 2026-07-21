import Image from "next/image";
import PageBackground from "../components/PageBackground";

export default function About() {
  return (
    <main className="relative min-h-screen bg-zinc-50 px-6 py-16 flex flex-col items-center">
      <PageBackground src="/hobbies/disc-golf.svg" alt="Disc golf" />
      <div className="relative z-10 max-w-2xl w-full mb-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors text-sm font-medium"
        >
          ← Back home
        </a>
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        <div className="flex items-center gap-4 mb-6">
          <Image
            src="/1718727040815.jpeg"
            alt="Andreas"
            width={72}
            height={72}
            className="rounded-full object-cover"
          />
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            About me
          </h1>
        </div>
        <p className="text-lg text-zinc-600 leading-relaxed mb-4">
          I&apos;m Andreas, a front-end developer based in Sweden. By day I
          work as an Operations and Support Technician at Dstny, where
          I&apos;ve also taken on the role of QA Owner for our analytics
          product. Before that I worked in first-line support at Loopia,
          troubleshooting websites and email for customers.
        </p>
        <p className="text-lg text-zinc-600 leading-relaxed mb-4">
          I studied Front End Development at EC Utbildning in Västerås,
          building on an earlier background in multimedia and electrical
          engineering. These days I build with React, Angular, and
          TypeScript, and I&apos;m always looking for excuses to learn
          something new.
        </p>
        <p className="text-lg text-zinc-600 leading-relaxed mb-4">
          Outside of work, I&apos;m a Linux tinkerer at heart — I spend a
          lot of my free time customizing my setup, breaking it in new and
          creative ways, and (usually) figuring out how to fix it again.
        </p>
        <p className="text-lg text-zinc-600 leading-relaxed">
          I also like to stay active outdoors — you&apos;ll find me
          playing disc golf, out for a run, and, more recently, I&apos;ve
          gotten into going to the gym too.
        </p>
      </div>
    </main>
  );
}
