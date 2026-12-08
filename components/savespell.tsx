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
    <main>
      <button className="border-2" onClick={save}>
        save
      </button>
      <p>{Issaved}</p>
    </main>
  );
}
