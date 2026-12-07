import Link from 'next/link'

const Navbar = () => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
         <Link href="/">page</Link>
         <Link href="/page2">page2</Link>
      </div>
    </header>
  );
};
export default Navbar;
