'use client'
import Link from 'next/link'
import { useContext } from 'react';
import { AuthContext } from './AuthProvider';


const Navbar = () => {
  const { session, loading } = useContext(AuthContext);

  // hide nav when not loged in
  if (loading || !session) {
    return null;
  }

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto py-4 flex items-center justify-between">
        <Link href="/" className='font-bold hover:font-extrabold'>Home</Link>
        <div className="flex gap-2">
        <Link href="/spells" className='bg-purple-500 p-1 rounded text-white shadow hover:bg-purple-600'>Spells</Link>
        <Link href="/equipment" className='bg-amber-500 p-1 rounded text-white shadow hover:bg-amber-600'>Equipment</Link>
        <Link href="/classes" className='bg-green-500 p-1 rounded text-white shadow hover:bg-green-600'>Classes</Link>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
