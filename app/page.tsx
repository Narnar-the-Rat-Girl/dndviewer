import Link from "next/link";
export default function Home() {
  
  return (
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <Link href="/spells">Spells</Link>
        <Link href="/equipment">Equipment</Link>
        <Link href="/classes">Classes</Link>
      </main>
  );
};

