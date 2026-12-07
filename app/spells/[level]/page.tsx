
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
  <ul>
        {spells.map((spell: any) => (
          
          <li key={spell.index}> 
           <Link href={`/spells/${level}/${spell.index}`}>{spell.name}</Link> </li>
        ))}
      </ul>

 );
}

export default function Home({ params }: PageProps) {

 

 
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
       <Suspense>
        <Spelllist params = {params}></Spelllist>
       </Suspense>
        
      </main>
    </div>
  );
};

