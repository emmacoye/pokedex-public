/** Home page*/

import { useQuery } from "@tanstack/react-query";
import { Pokedex } from "@/data/models/pokedex";

export default function Home() {
  // fetch pokemon api
  const fetchPokemon = async (): Promise<Pokedex> => {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50&offset=0');
    return (await response.json()) as unknown as Pokedex;
  };

  // react query hook
  const { data, error, isLoading } = useQuery({
    queryKey: ["pokemon"], 
    queryFn: fetchPokemon, 
  });

  // loading state
  if (isLoading) {
    return <div className="p-8">Loading Pokemon...</div>;
  }

  // error message
  if (error) {
    return <div className="p-8">Error loading Pokemon</div>;
  }

  // for styling each pokemon
  const randomColorGenerator = (index: number) => {
    const colors = [
      'bg-green-200',
      'bg-yellow-200',
      'bg-purple-200',
      'bg-red-200',
      'bg-blue-200', 
    ];
    return colors[index % colors.length];
  };

  // main return
  return (
    <div className="p-8 bg-black">
      <h1 className="text-4xl text-center font-bold mb-4 text-white">Pokédex</h1>
      
      {data && (
        <div>
          <p className="text-right text-white">Found {data.count} Pokemon total</p>
          <div className="grid grid-cols-3 gap-7 mt-4 bg-white rounded-2xl p-4">
            {data.results.map((pokemon, index) => (
              <div key={pokemon.name} className={`border hover:scale-105 transition-all duration-300 border-gray-300 rounded-lg text-black text-center font-bold uppercase p-4 ${randomColorGenerator(index)}`}>
                {pokemon.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
