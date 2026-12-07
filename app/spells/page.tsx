"use client";
const BASE_URL = "https://www.dnd5eapi.co";
import Link from "next/link";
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

export async function getAllSpells() {

    const response = await fetch(BASE_URL + "/api/2014/spells?level=1")
    const spellIndexes = await response.json();
  return Promise.all(
    spellIndexes.results.map((index: any) =>
      fetch(BASE_URL + index.url).then((response) => response.json())
    )
  );
}

export default function Home() {

 const [spells, setSpells] = useState<Spell[]>([]);

  useEffect(() => {
    getAllSpells().then(setSpells).catch(console.error);
  }, []);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ul>
        {spells.map((spell) => (
          
          <li key={spell.index}> name: {spell.name} level: {spell.level} desc {spell.desc}
           <Link href={`/spells/${spell.index}`}>{spell.name}</Link> </li>
        ))}
      </ul>
      </main>
    </div>
  );
};

