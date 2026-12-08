"use client";
import { supabase } from "@/lib/supabase";
import { useState } from "react";


interface SaveSpellProps {
  spellIndex: string;
  spellName: string;
  spellLevel: number;
}

export default function SaveSpell({ spellIndex, spellName, spellLevel  }: SaveSpellProps) {
  const [saved, setSaved] = useState("");

  async function save() {
    const { error, data } = await supabase
      .from("saved_spells")
      .insert({ spell_index: spellIndex, spell_name: spellName, spell_level: spellLevel })
      .select();
    if (error?.code === "23505") {
      setSaved("Already Saved");
    } else if (error) {
      setSaved("Error!");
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
