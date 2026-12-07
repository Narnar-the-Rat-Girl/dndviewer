
import Card from "@/components/Card";

interface PageProps {
params: Promise<{ id: string; }>;
}

const spellspage = async ({ params }: PageProps) => {
    const { id } = await params;
    const response = await fetch(`https://www.dnd5eapi.co/api/2014/spells/${id}`);
    const spell = await response.json();
    return (
    <main> 
        <Card>
        <h1 className="mb-3">{spell.name}</h1>
        <p>{spell.desc}</p>
        </Card>
    </main>
    );
};
export default spellspage;