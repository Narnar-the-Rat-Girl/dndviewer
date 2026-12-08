// made by ashley, styling by camille
// finished 2026-12-07
// this page is a spell book that shows all the saved spells the user has saved, it uses usestate to hold onto the vaules displayed on the list.
// the page has the ability to delete spells and each spell links back to its page using the spells level and name. 

"use client";

import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Suspense } from "react";
import { useEffect, useState } from "react";

export default function SpellBook() {
  // deletes spell from supabase and updates the spell list use state 
  function DeleteSpell({ id }: { id: number }) {
    async function Delete() {
      const { error, data } = await supabase
        .from("saved_spells")
        .delete()
        .eq("id", id);
      setSpells((prevItems) => prevItems.filter((item) => item.id !== id));

      console.log({ data, error });
    }

    return (
      <main>
        <button className="bg-red-500 p-2 border shadow text-white rounded hover:bg-red-600" onClick={Delete}>
          remove
        </button>
      </main>
    );
  }
  // use state for spell list display
  const [spells, setSpells] = useState<any[]>([]);
  useEffect(() => {
    supabase
      .from("saved_spells")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          console.log(error);
        }
        setSpells(data ?? []);
      });
  }, []);

  return (
    <main className="flex flex-col items-center py-12 px-4">
      <h1>Saved Spells</h1>
      <Suspense fallback={<p>Loading spells...</p>}>
      {/* maps out all the spells saved */}
        <ul className="w-full max-w-2xl">
          {spells?.map((spell) => (
            <li
              className="flex justify-between items-center"
              key={spell.spell_name}
            >
              <p>{spell.spell_name}</p>
              <div className="flex gap-3 items-center">
                {/* links back to the spell page */}
                <Link
                  className="text-blue-500 hover:text-blue-600"
                  href={`/spells/${spell.spell_level}/${spell.spell_index}`}
                >
                  Open Spell
                </Link>
                {/* button to remove spells */}
                <DeleteSpell id={spell.id}></DeleteSpell>
              </div>
            </li>
          ))}
        </ul>
      </Suspense>
    </main>
  );
}
