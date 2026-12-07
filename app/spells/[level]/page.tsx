
const BASE_URL = "https://www.dnd5eapi.co";
import Link from "next/link";
import { Suspense } from "react";

interface Spell {
  index: string;
  name: string;
  level: number
  description: string[];
  higher_level: string[];
  range: string;
  components: string[];
  material: string;
  ritual: boolean;
  duration: string;
  concentration: boolean;
  casting_time: string;
  attack_type: string;
}
interface PageProps {
params: Promise<{ level: string; }>;
}
export async function getAllSpells(level: string) {

    const response = await fetch(BASE_URL + "/api/2024/spells?level="+level)
    const spellIndexes = await response.json();
    return spellIndexes.results
  
}
async function Spelllist({ params }: PageProps){
const { level } = await params;

 const spells = await getAllSpells(level);
 return(
  <ul className="w-full max-w-2xl">
        {spells.map((spell: any) => (
          
          <li key={spell.index}> 
           <Link href={`/spells/${level}/${spell.index}`}>{spell.name}</Link> </li>
        ))}
      </ul>

 );
}

export default async function Home({ params }: PageProps) {
  const { level } = await params;

  return (
    <main className="flex flex-col items-center py-12 px-4">
      <h1>{level === "0" ? "Cantrips" : `Level ${level} Spells`}</h1>
      <Suspense fallback={<p>loading..</p>}>
        <Spelllist params={params} />
      </Suspense>
    </main>
  );
}
