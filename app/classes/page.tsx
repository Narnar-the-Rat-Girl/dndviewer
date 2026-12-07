import Link from "next/link";

const classes = [
  "barbarian", "bard", "cleric", "druid", "fighter", "monk",
  "paladin", "ranger", "rogue", "sorcerer", "warlock", "wizard",
];

export default function Classes() {
  

  return (
      <main className="flex flex-col justify-center items-center h-full">
        <h1>Classes</h1>
        <ul className="w-full max-w-2xl">
        {classes.map((clas) => (
          <li key={clas}>
            <Link href={`/classes/${clas}`}>
              {clas}
            </Link>
          </li>
        ))}
      </ul>
      </main>
  );
};

