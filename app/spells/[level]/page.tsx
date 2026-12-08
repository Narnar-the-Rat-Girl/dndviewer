// page made by ashley hearn
// styling by camille
// finished 2026-12-07
// this page displays a list of all spells of the given level, each spell is a link that opens the spell viewer page by sending the spell_index of the chosen spell

const BASE_URL = "https://www.dnd5eapi.co";
import Link from "next/link";
import { Suspense } from "react";
// calls for the level passed on the level select page
interface PageProps {
  params: Promise<{ level: string }>;
}
// calls all spells of the passed level then it passes the results
export async function getAllSpells(level: string) {
  const response = await fetch(BASE_URL + "/api/2024/spells?level=" + level);
  const spellIndexes = await response.json();
  return spellIndexes.results;
}
// displays the spells as a list of link that rout to the spells display page, gets the list of spells from getAllSpells
async function Spelllist({ params }: PageProps) {
  const { level } = await params;

  const spells = await getAllSpells(level);
  return (
    <ul className="w-full max-w-2xl">
      {spells.map((spell: any) => (
        <li key={spell.index}>
          <Link href={`/spells/${level}/${spell.index}`}>
            {spell.name}
          </Link>{" "}
        </li>
      ))}
    </ul>
  );
}

export default async function Home({ params }: PageProps) {
  const { level } = await params;

  return (
    <main className="flex flex-col items-center py-12 px-4">
      <h1>{level === "0" ? "Cantrips" : `Level ${level} Spells`}</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <Spelllist params={params} />
      </Suspense>
    </main>
  );
}
