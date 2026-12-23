"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="flex w-full max-w-3xl flex-col gap-8 rounded-2xl border border-black/10 bg-white p-10 shadow-sm dark:border-white/15 dark:bg-zinc-950">
        <div className="flex items-center justify-between gap-4">
          <Image
            className="h-5 w-[100px] dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            ProjectFleender • Test
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight">
            Test de la page d’accueil
          </h1>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Si vous voyez ce bloc et que le bouton réagit sans erreur dans la
            console (en fenêtre privée), votre base Next.js est opérationnelle.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setClicks((prev) => prev + 1)}
            className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Tester l’interaction ({clicks})
          </button>

          <button
            type="button"
            onClick={() => setClicks(0)}
            className="inline-flex h-11 items-center justify-center rounded-full border border-black/15 px-4 text-sm font-medium transition-colors hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
          >
            Réinitialiser
          </button>
        </div>
      </main>
    </div>
  );
}