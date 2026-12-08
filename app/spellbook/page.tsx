"use client";

import { supabase } from "@/lib/supabase";
import { createClient } from "@supabase/supabase-js"
import Link from "next/link";
import { Suspense } from "react";
import { useEffect, useState } from "react";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;


export default function SpellBook() {


    function DeleteSpell({ id }: { id: number }){

    // console.log("SaveSpell rendered in browser");
    async function Delete() {
        const {error, data} = await supabase
    .from("saved_spells").delete().eq("id", id)
    setSpells((prevItems) => prevItems.filter((item) => item.id !== id));
    console.log({ data, error });
    }
    
    return(
        <main>
            <button className="bg-red-500 p-2 border shadow text-white rounded hover:bg-red-600" onClick={Delete}>remove</button>
        </main>
        

    );
}
    const [spells, setSpells] = useState<any[]>([]);
    useEffect(() => {
        supabase
    .from("saved_spells").select("*").then(({data, error}) => {
        if (error){
            console.log(error);
        }
        setSpells(data ?? []);
    });

    }, []);


  return (
    <main className="flex flex-col items-center py-12 px-4">
      <h1>Saved Spells</h1>
      <Suspense fallback={<p>Loading spells...</p>}>
        <ul className="w-full max-w-2xl">
      {spells?.map((spell) => (
        <li  className="flex justify-between items-center" key={spell.spell_name}>
          <p>
            {spell.spell_name} 
          </p>
          <div className="flex gap-3">
            <Link className="text-blue-500 hover:text-blue-600"
            href={`/spells/${spell.spell_level}/${spell.spell_index}`}>
            open spell
            </Link>
            <DeleteSpell id={spell.id}></DeleteSpell>
          </div>
         </li>
      ))}
    </ul>;
      </Suspense>
    </main>
  );
}