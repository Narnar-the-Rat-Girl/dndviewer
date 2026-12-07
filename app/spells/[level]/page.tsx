"use client";
const BASE_URL = "https://www.dnd5eapi.co";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Spell {
  index: string;
  name: string;
  level: number
  desc: string[];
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

    const response = await fetch(BASE_URL + "/api/2014/spells?level="+level)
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
    <main className="flex flex-col items-center min-h-screen">
      <h1>Level {level} Spells</h1>
      <ul className="w-full max-w-2xl">
        {spells.map((spell) => (
          <li key={spell.index}>
            <Link href={`/spells/${level}/${spell.index}`}>
              {spell.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
    );

};

