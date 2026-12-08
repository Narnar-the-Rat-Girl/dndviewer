// page made by ashley hearn
// styling by camille
// finished 2026-12-07
// 
import Link from "next/link";

export default function Home() {
  const linkClass = "text-5xl p-4 rounded-lg shadow text-white";
  return (
      <main className="flex flex-wrap w-full h-full items-center justify-center gap-6">
        <Link className={`bg-purple-500 hover:bg-purple-600 ${linkClass}`} href="/spells">Spells</Link>
        <Link className={`bg-yellow-500 hover:bg-yellow-600 ${linkClass}`} href="/spellbook">Spell Book</Link>
        <Link className={`bg-green-500 hover:bg-green-600 ${linkClass}`} href="/classes">Classes</Link>
        {}
      </main>
  );
}
