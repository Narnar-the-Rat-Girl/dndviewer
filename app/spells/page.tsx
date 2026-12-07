import Card from "@/components/Card";
import Link from "next/link";

const levels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];


export default function spelllevelpicker() {
  return (
    <main className="flex flex-col justify-center items-center h-full">
      <h1>Spells</h1>
      <ul className="w-full max-w-2xl">
        {levels.map((level) => (
          <li key={level}>
            <Link href={`/spells/${level}`}>
              {level === 0 ? "Cantrips" : `Level ${level}`}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}