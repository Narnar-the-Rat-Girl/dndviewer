import Link from "next/link";


export default function Classes() {
  

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p>Classes</p>
        <ul>
            <li>
                <Link href={`/classes/$Artificer`}>Artificer</Link>
            </li>
            <li>
                <Link href={`/classes/$Barbarian`}>Barbarian</Link>
            </li>
            <li>
                <Link href={`/classes/$Cleric`}>Cleric</Link>
            </li>
            <li>
                <Link href={`/classes/$Fighter`}>Fighter</Link>
            </li>
            <li>
                <Link href={`/classes/$Monk`}>Monk</Link>
            </li>
            <li>
                <Link href={`/classes/$Paladin`}>Paladin</Link>
            </li>
            <li>
                <Link href={`/classes/$Ranger`}>Ranger</Link>
            </li>
            <li>
                <Link href={`/classes/$Rogue`}>Rogue</Link>
            </li>
            <li>
                <Link href={`/classes/$Sorcerer`}>Sorcerer</Link>
            </li>
            <li>
                <Link href={`/classes/$Warlock`}>Warlock</Link>
            </li>
            <li>
                <Link href={`/classes/$Wizard`}>Wizard</Link>
            </li>
        </ul>
      </main>
    </div>
  );
};

