import Card from "@/components/Card";
import Link from "next/link";

const levels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];


export default function spelllevelpicker() {
  return (
    <main className="p-6">
      <ul>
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