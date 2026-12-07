import { Suspense } from "react";

import Card from "@/components/Card";

interface PageProps {
  params: Promise<{ id: string }>;
}
async function Spellinfo({ params }: PageProps) {
  const { id } = await params;
  const response = await fetch(`https://www.dnd5eapi.co/api/2024/spells/${id}`);
  const spell = await response.json();
  return (
    <main>
      
      <h1 className="mb-3">{spell.name}</h1>
      <p>Casting Time: {spell.casting_time}</p>
      <p>Range: {spell.range}</p>
      <p>Components: {spell.components}</p>
      <p>Duration: {spell.duration}</p>
      <p>{spell.description}</p>
      <p>At higher levels. {spell.higher_level}</p>
    </main>
  );
};


export default function spellspage  ({ params }: PageProps) {

  return (
    <main>
        <Card>
      <Suspense fallback = {<p>loading..</p>}>
        <Spellinfo params={params}></Spellinfo> 
      </Suspense>
        </Card>
    
    </main>
  );
};
