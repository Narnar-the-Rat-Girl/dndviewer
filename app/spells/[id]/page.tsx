

interface PageProps {
params: Promise<{ id: string; }>;
}
interface Spell {
  index: string;
  name: string;
  level: number
  desc: string[];
  higher_level: string[];
  range: string;
  components: string[];
  material: string;
  ritual: boolean;
  duration: string;
  concentration: boolean;
  casting_time: string;
  attack_type: string;
}


const spellspage = async ({ params }: PageProps) => {
const { id } = await params;
const response = await fetch(`https://www.dnd5eapi.co/api/2014/spells/${id}`);
const spell = await response.json();
return <main> <p className="p-6">{spell.name}</p>
<p>{spell.desc}</p>
</main>;
};
export default spellspage;