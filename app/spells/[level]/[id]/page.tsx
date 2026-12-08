import { Suspense } from "react";
import Card from "@/components/Card";
import SaveSpell from "@/components/savespell";

interface PageProps {
  params: Promise<{ id: string }>;
}

const labelDivClass = "flex items-center gap-2"

async function Spellinfo({ params }: PageProps) {
  const { id } = await params;
  const response = await fetch(`https://www.dnd5eapi.co/api/2024/spells/${id}`);
  const spell = await response.json();
  return (
    <main>
        
        <h1 className="mb-3">{spell.name}</h1>

        <div className={labelDivClass}>
            <h3>Casting Time: </h3>
            <p>{spell.casting_time}</p>
        </div>

        <div className={labelDivClass}>
            <h3>Range: </h3>
            <p>{spell.range}</p> 
        </div>


        <div className={labelDivClass}>
            <h3>Components: </h3>  
            <p>{spell.components}</p>
        </div>

        <div className={labelDivClass}>
            <h3>Duration: </h3>
            <p>{spell.duration}</p>
        </div>

        <p>{spell.description}</p>

        {spell.higher_level?.length > 0 && (
        <div className={labelDivClass}>
            <h3>At higher levels: </h3>
            <p>{spell.higher_level}</p>
        </div>
        )}
        <div className="flex w-full justify-center mt-4">
        <SaveSpell 
        spellIndex={spell.index} 
        spellName={spell.name} 
        spellLevel={spell.level}/>
        </div>
    </main>
  );
};


export default function SpellsPage  ({ params }: PageProps) {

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
