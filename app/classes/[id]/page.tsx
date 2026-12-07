import { Suspense } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function ClassLevelInfo({level, classname,}){

}

async function ClassInfo({ params }: PageProps) {
  const { id } = await params;
  const response = await fetch(`https://www.dnd5eapi.co/api/2024/classes/${id}`);
  const clas = await response.json();
  const levelresponse = await fetch(`https://www.dnd5eapi.co/api/2024/classes/${id}/levels/1`);
  const levels = await levelresponse.json();

  return (
    <main>
            <p>{clas.name}</p>
            <p>{clas.class_levels}</p>
            <p>{levels.level}</p>
             <ul>
        {levels.features?.map((feature: any) => (
          <li key={feature.index}>{feature.name}</li>
        ))}
      </ul>
    </main>
  );
};




export default function classpage  ({ params }: PageProps) {

  return (
    <main>
      <Suspense>
        <ClassInfo params={params}></ClassInfo> 
      </Suspense>
    
    </main>
  );
};