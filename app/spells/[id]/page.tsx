

interface PageProps {
params: Promise<{ id: string; }>;
}

const spellspage = async ({ params }: PageProps) => {
const { id } = await params;
const response = await fetch(`https://www.dnd5eapi.co/api/2024/spells/${id}`);
const spell = await response.json();
return <main> <p className="p-6">{spell.name}</p>
<p>{spell.description}</p>
</main>;
};
export default spellspage;