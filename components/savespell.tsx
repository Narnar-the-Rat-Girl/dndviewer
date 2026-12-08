"use client";
import { supabase } from "@/lib/supabase";
import { createClient } from "@supabase/supabase-js";
import { useState } from "react";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

interface SaveSpellProps {
  spellIndex: string;
  spellName: string;
  spellLevel: number;
}

export default function SaveSpell({ spellIndex, spellName, spellLevel  }: SaveSpellProps) {
  const [Issaved, Setsaved] = useState("");

  async function save() {
    const { error, data } = await supabase
      .from("saved_spells")
      .insert({ spell_index: spellIndex, spell_name: spellName, spell_level: spellLevel })
      .select();
    if (error?.code === "23505") {
      Setsaved("already saved");
    } else if (error) {
      Setsaved(error.message);
    } else {
      Setsaved("saved");
    }
  }

  return (
    <div className="flex flex-col justify-center items-center">
      <button className="bg-blue-500 hover-blue-600 text-white rounded shadow p-1" onClick={save}>
        Save
      </button>
      <p>{Issaved}</p>
      </div>

  );
}
