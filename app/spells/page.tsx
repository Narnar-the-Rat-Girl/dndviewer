// page made by ashley hearn
// styling by camille
// finished 2026-12-07
// displays a list of all the spell level options and sends that level to the spell level page
import Card from "@/components/Card";
import Link from "next/link";

const levels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function spelllevelpicker() {
  return (
    <main className="flex flex-col justify-center items-center h-full">
      <h1>Spells</h1>
      {/* list of all level options */}
      <ul className="w-full max-w-2xl">
        {levels.map((level) => (
          <li key={level}>
            <Link href={`/spells/${level}`}>
              {/* display spell level 0 as cantrips */}
              {level === 0 ? "Cantrips" : `Level ${level}`}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
