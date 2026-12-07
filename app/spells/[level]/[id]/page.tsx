import { Suspense } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}
async function Spellinfo({ params }: PageProps) {
  const { id } = await params;
  const response = await fetch(`https://www.dnd5eapi.co/api/2024/spells/${id}`);
  const spell = await response.json();
  return (
    <main>
      
      <p className="p-6">{spell.name}</p>
      <p>{spell.description}</p>
    </main>
  );
};


export default function spellspage  ({ params }: PageProps) {

  return (
    <main>
      <Suspense>
        <Spellinfo params={params}></Spellinfo> 
      </Suspense>
    
    </main>
  );
};
