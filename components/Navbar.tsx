// page made by camille
// finished 2026-12-07
"use client";
import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { supabase } from "@/lib/supabase";

const Navbar = () => {
  const { session, isAdmin, loading } = useContext(AuthContext);

  const handleLogOut = async () => {
    await supabase.auth.signOut();
  };

  // hide nav when not logged in
  if (loading || !session) {
    return null;
  }

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto py-4 flex items-center justify-between">
        <Link href="/" className="font-bold hover:font-extrabold">
          Home
        </Link>

        <div className="flex gap-2">
          {/* Users button will only show up if the user is an admin */}
          {isAdmin && (
            <Link
              href={"./users"}
              className="bg-red-500 p-1 px-3 rounded-full text-white shadow hover:bg-red-600"
            >
              Users
            </Link>
          )}
          <Link
            href="/spells"
            className="bg-purple-500 p-1 rounded text-white shadow hover:bg-purple-600"
          >
            Spells
          </Link>
          <Link
            href="/spellbook"
            className="bg-yellow-500 p-1 rounded text-white shadow hover:bg-yellow-600"
          >
            Spell Book
          </Link>
          <Link
            href="/classes"
            className="bg-green-500 p-1 rounded text-white shadow hover:bg-green-600"
          >
            Classes
          </Link>

          <button
            onClick={handleLogOut}
            className="text-sm font-semibold text-blue-500 border border-blue-500 px-3 py 1 rounded-full cursor-pointer hover:bg-blue-500 hover:text-white"
          >
            Log Out
          </button>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
