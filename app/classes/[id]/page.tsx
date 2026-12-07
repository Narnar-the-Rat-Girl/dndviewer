import { Suspense } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}
interface ClassLevelProps{
    level: number;
    classname: string;

};
interface ClassFeatProps{
    feature: string;
};
const levelslist = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 ,14 ,15, 16, 17, 18 ,19, 20];

async function Classfeature({feature}: ClassFeatProps){
  const featresponse = await fetch(`https://www.dnd5eapi.co${feature}`);
  const feat = await featresponse.json();
    return (
    <main>
        <p>{feat.description}</p>
    </main>
  );
}
async function ClassLevelInfo({level, classname}: ClassLevelProps){
  const levelresponse = await fetch(`https://www.dnd5eapi.co/api/2024/classes/${classname}/levels/${level}`);
  const levels = await levelresponse.json();
    return (
    <main>
        <h3>Level {levels.level}</h3>
          <ul>
        {levels.features?.map((feature: any) => (
          <li key={feature.index}>
            <h3>{feature.name}</h3>
          <Classfeature feature = {feature.url}></Classfeature>
          </li>
        ))}
      </ul>
    </main>
  );

}





async function ClassInfo({ params }: PageProps) {
  const { id } = await params;
  const response = await fetch(`https://www.dnd5eapi.co/api/2024/classes/${id}`);
  const clas = await response.json();


  return (
    <main className="p-12">
      <div className="flex flex-col justify-center items-center">

            <h1>{clas.name}</h1>
            <h2>Hit die</h2> 
            <p> D{clas.hit_die}</p>
            <h2>Saving throws</h2>
            <ul className="w-full max-w-2xl">
            {clas.saving_throws?.map((s: any) => (
          <li key={s.index}>{s.name}</li>
        ))}
      </ul>
      <h2>Proficiencies</h2>
      <ul className="w-full max-w-2xl">
            {clas.proficiencies?.map((s: any) => (
          <li key={s.index}>{s.name}</li>
        ))}
      </ul>
      </div>

      <ul>
        {levelslist.map((level: number) => (
          <li key={level}>
            <ClassLevelInfo level={level} classname={id}></ClassLevelInfo>
          </li>
        ))}
      </ul>
    
    </main>
  );
};




export default function classpage  ({ params }: PageProps) {

  return (
    <main>
      <Suspense fallback = {<p>loading..</p>}>
        <ClassInfo params={params}></ClassInfo> 
      </Suspense>
    
    </main>
  );
};