"use client";

import Image from "next/image";
// https://docs.dnd5eapi.co
import { getAllSpells } from "./api";
import { useEffect, useState } from "react";
// const BASE_URL = "https://www.dnd5eapi.co";
// export async function getAllSpells() {
//   return fetch(BASE_URL + "/api/2014/spells").then((response) => response.json());
// }
interface Spell {
  index: string;
  name: string;
}

export default function Home() {
  // const response = await fetch(BASE_URL);
  // const data: { results: Spell[] } = await response.json();
 const [spells, setSpells] = useState<Spell[]>([]);

  useEffect(() => {
    getAllSpells().then(setSpells).catch(console.error);
  }, []);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p>hi</p>
        {/* {data.results.map((spell) => (
          <article
            key={spell.index}
            className="bg-white rounded-xl border border-slate-200 p-4 text-center"
          >
            <p className="text-sm font-semibold text-slate-900">{spell.name}</p>
          </article>
        ))} */}
        <ul>
        {spells.map((spell) => (
          <li key={spell.index}>{spell.name}</li>
        ))}
      </ul>
      <p>s</p>
      </main>
    </div>
  );
};

