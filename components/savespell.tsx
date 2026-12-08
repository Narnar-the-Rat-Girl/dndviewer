// page made by ashley hearn
// styling by camille
// finished 2026-12-07
// this page makes a button that can save a spell with the passed values of name index and level (more can be added if more info is wanted to be shown in the spell book)

"use client";
import { supabase } from "@/lib/supabase";
import { useState } from "react";

// props that the save spell needs, level is for routing back to the page link 
interface SaveSpellProps {
  spellIndex: string;
  spellName: string;
  spellLevel: number;
}

export default function SaveSpell({ spellIndex, spellName, spellLevel  }: SaveSpellProps) {
  const [saved, setSaved] = useState("");

  // save button, makes a row for the user with the spell info in the spell table and updates the isSaved prop to saved, already saved or the error if theres a error
  async function save() {
    const { error, data } = await supabase
      .from("saved_spells")
      .insert({ spell_index: spellIndex, spell_name: spellName, spell_level: spellLevel })
      .select();
      // 23505 is the error code for a duplicate 
    if (error?.code === "23505") {
      setSaved("Already Saved");
    } else if (error) {
      setSaved(error.message);
    } else {
      setSaved("Saved");
    }
  }

  return (
    <div className="flex flex-col justify-center items-center">
      <button className="bg-blue-500 hover-blue-600 text-white rounded shadow p-1" onClick={save}>
        Save
      </button>
      <p>{saved}</p>
      </div>
  );
}
