const BASE_URL = "https://www.dnd5eapi.co";


export async function getAllSpells(level: string) {

    const response = await fetch(BASE_URL + "api/2024/magic-items/?rarity=rare")
    const spellIndexes = await response.json();
    return spellIndexes.results
  
}

export default function Equipment() {
  
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p>magic items</p>
      </main>
    </div>
  );
};

