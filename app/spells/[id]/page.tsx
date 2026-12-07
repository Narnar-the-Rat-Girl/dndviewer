

interface PageProps {
params: Promise<{ id: string; }>;
}

const spellspage = async ({ params }: PageProps) => {
const { id } = await params;
const res = await fetch(`https://www.dnd5eapi.co/api/2014/spells/${id}`);
  const spell = await res.json();
return <main className="p-6">You asked for {spell.name}.</main>;
};
export default spellspage;