const BASE_URL = "https://www.dnd5eapi.co";

export async function getAllSpells() {

    const response = await fetch(BASE_URL + "/api/2014/spells?level=1")
    const spellIndexes = await response.json();
//   const spellIndexes = await fetch(BASE_URL + "/api/2014/spells?level=1").then((response) =>
//     response.json()
  return Promise.all(
    spellIndexes.results.map((index: any) =>
      fetch(BASE_URL + index.url).then((response) => response.json())
    )
  );
}
// export async function getAllSpells() {
//   const response = await fetch(BASE_URL + "/api/2014/spells");
//   const data = await response.json();
//   return data.results;
// }