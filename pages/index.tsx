/** Home page*/

import { useQuery } from "@tanstack/react-query";
import { Pokedex } from "@/data/models/pokedex";
import { useState } from "react";

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  // fetch pokemon api
  const fetchPokemon = async (page: number): Promise<Pokedex> => {
    const offset = (page - 1) * itemsPerPage;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${itemsPerPage}&offset=${offset}`);
    return (await response.json()) as unknown as Pokedex;
  };

  // react query hook
  const { data, error, isLoading } = useQuery({
    queryKey: ["pokemon", currentPage], 
    queryFn: () => fetchPokemon(currentPage), 
  });

  // loading state
  if (isLoading) {
    return <div className="p-8 items-center justify-center text-3xl font-bold">Loading Pokemon...</div>;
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

  // pagination handlers
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (data && currentPage < Math.ceil(data.count / itemsPerPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  // calculate total pages
  const totalPages = data ? Math.ceil(data.count / itemsPerPage) : 0;

  // main return
  return (
    <div className="p-8 bg-black">
      <h1 className="text-4xl text-center font-bold mb-4 text-white">Pokédex</h1>
      
      {data && (
        <div>

          {/* Pagination*/}
          <div className="flex justify-end items-center gap-4 mt-6">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className={`px-6 py-2 rounded-lg font-bold transition-all duration-300 ${
                currentPage === 1
                  ? 'bg-gray-600 text-gray-300'
                  : 'bg-gray-50 text-black hover:bg-blue-400 hover:text-white hover:scale-105'
              }`}
            >
              Previous
            </button>
            
            <span className="text-white font-bold">
              {currentPage} / {totalPages}
            </span>
            
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`px-6 py-2 rounded-lg font-bold transition-all duration-300 ${
                currentPage === totalPages
                  ? 'bg-gray-600 text-gray-300'
                  : 'bg-gray-50 text-black hover:bg-blue-400 hover:text-white hover:scale-105'
              }`}
            >
              Next
            </button>
          </div>
          
          <div className="grid grid-cols-5 gap-10 mt-4 bg-gray-50 rounded-2xl p-4">
            {data.results.map((pokemon, index) => (
              <div key={pokemon.name} className={`border hover:scale-105 transition-all duration-300 border-gray-300 rounded-lg text-black text-center font-bold uppercase p-4 ${randomColorGenerator(index)}`}>
                {pokemon.name}
              </div>
            ))}
          </div>
          {/* Header with Pokemon total count */}
          <div className="flex justify-end mb-4 p-8">
            <p className="text-white">Found {data.count} Pokemon total</p>
          </div>
        </div>
        
      )}
    </div>
    
  );
}
