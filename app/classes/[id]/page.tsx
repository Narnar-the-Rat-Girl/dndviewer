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
            <h1>Level {levels.level}</h1>
             <ul>
        {levels.features?.map((feature: any) => (
          <li key={feature.index}><h1>{feature.name}</h1> <Classfeature feature = {feature.url}></Classfeature></li>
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
    <main>
            <h1>{clas.name}</h1>
            <h1>Hit die</h1> 
            <p> d{clas.hit_die}</p>
            <h1>saving throws</h1>
            <ul>
            {clas.saving_throws?.map((s: any) => (
          <li key={s.index}>{s.name}</li>
        ))}
      </ul>
      <h1>Proficiencies</h1>
      <ul>
            {clas.proficiencies?.map((s: any) => (
          <li key={s.index}>{s.name}</li>
        ))}
      </ul>



        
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