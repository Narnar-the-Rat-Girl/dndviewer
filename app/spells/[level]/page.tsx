"use client";
const BASE_URL = "https://www.dnd5eapi.co";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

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
params: Promise<{ id: string; }>;
}
export async function getAllSpells(level: string) {

    const response = await fetch(BASE_URL + "/api/2024/spells?level="+level)
    const spellIndexes = await response.json();
    return spellIndexes.results
  
}

export default function Home({ params }: PageProps) {
const { level } = useParams<{ level: string }>();

 const [spells, setSpells] = useState<Spell[]>([]);
 

  useEffect(() => {
    getAllSpells(level).then(setSpells).catch(console.error);
  }, [level]);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ul>
        {spells.map((spell) => (
          
          <li key={spell.index}> 
           <Link href={`/spells/${level}/${spell.index}`}>{spell.name}</Link> </li>
        ))}
      </ul>
      </main>
    </div>
  );
};

