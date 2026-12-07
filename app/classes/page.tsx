import Link from "next/link";

const classes = [
  "barbarian", "bard", "cleric", "druid", "fighter", "monk",
  "paladin", "ranger", "rogue", "sorcerer", "warlock", "wizard",
];

export default function Classes() {
  

  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <p>Classes</p>
        <ul>
        {classes.map((clas) => (
          <li key={clas}>
            <Link href={`/classes/${clas}`}>
              {clas}
            </Link>
          </li>
        ))}
      </ul>
      </main>
    </div>
  );
};

