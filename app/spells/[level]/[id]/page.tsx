// page made by ashley hearn
// styling by camille
// finished 2026-12-07
// fairly simple page that calls the api for the spell on the page and displays its information, also has the save button on the page to save the spell to the users spellbook
import { Suspense } from "react";
import Card from "@/components/Card";
import SaveSpell from "@/components/savespell";
// props for the pages id passed as the spells id
interface PageProps {
  params: Promise<{ id: string }>;
}

const labelDivClass = "flex items-center gap-2";

// function that calls for the spells id in the api and displays the important information, ie name, casting time, description...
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
          <h3>At Higher Levels: </h3>
          <p>{spell.higher_level}</p>
        </div>
      )}
      <div className="flex w-full justify-center mt-4">
        {/* button to save the spell passes the spells index, name and level */}
        <SaveSpell
          spellIndex={spell.index}
          spellName={spell.name}
          spellLevel={spell.level}
        />
      </div>
    </main>
  );
}
// loads the page info
export default function spellspage({ params }: PageProps) {
  return (
    <main>
      <Card>
        <Suspense fallback={<p>Loading..</p>}>
          <Spellinfo params={params}></Spellinfo>
        </Suspense>
      </Card>
    </main>
  );
}
