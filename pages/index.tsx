/** Home page */

import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Pokedex } from "@/data/models/pokedex";
import { useState } from "react";

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  const fetchPokemon = async (page: number): Promise<Pokedex> => {
    const offset = (page - 1) * itemsPerPage;
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${itemsPerPage}&offset=${offset}`
    );
    return (await response.json()) as Pokedex;
  };

  const { data, error, isLoading } = useQuery({
    queryKey: ["pokemon", currentPage],
    queryFn: () => fetchPokemon(currentPage),
  });

  if (isLoading) {
    return (
      <div className="p-8 items-center justify-center text-3xl font-bold">
        Loading Pokemon...
      </div>
    );
  }
  if (error) {
    return <div className="p-8">Error loading Pokemon</div>;
  }

  const randomColorGenerator = (index: number) => {
    const colors = [
      //https://tailwindcss.com/docs/background-image
      "bg-gradient-to-br from-sky-200 to-indigo-300",
      "bg-gradient-to-br from-amber-200 to-yellow-300",
      "bg-gradient-to-br from-pink-200 to-rose-300",
      "bg-gradient-to-br from-green-200 to-emerald-300",
    ];
    return colors[index % colors.length];
  };

  const nameFormatter = (name: string) =>
    name.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };
  const handleNextPage = () => {
    if (data && currentPage < Math.ceil(data.count / itemsPerPage)) {
      setCurrentPage((p) => p + 1);
    }
  };

  const totalPages = data ? Math.ceil(data.count / itemsPerPage) : 0;

  //  helps me find the id
  const idFromUrl = (url: string) => {
    const trimmed = url.replace(/\/$/, "");
    const parts = trimmed.split("/");
    return parts[parts.length - 1]; 
  };

  return (
    <div className="p-8 bg-black">
     <h1 className="text-4xl text-center font-bold mb-4 text-white">Pokédex</h1>

      {data && (
        <div>
          {/* pagination for top */}
          <div className="flex justify-end items-center gap-4 mt-6">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className={`px-6 py-2 rounded-lg font-bold transition-all duration-200 ${
                currentPage === 1
                  ? "bg-gray-600 text-gray-300"
                  : "bg-gray-50 text-black hover:bg-gradient-to-br from-sky-200 to-indigo-300 hover:scale-105"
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
              className={`px-6 py-2 rounded-lg font-bold transition-all duration-200 ${
                currentPage === totalPages
                  ? "bg-gray-600 text-gray-300"
                  : "bg-gray-50 text-black hover:bg-gradient-to-br from-sky-200 to-indigo-300 hover:scale-105"
              }`}
            >
              Next
            </button>
          </div>

          {/* displaying each pokemon */}
          <ul className="grid grid-cols-5 gap-10 mt-4 bg-gray-50 rounded-2xl p-4">
            {data.results.map((p, index) => {
              const id = idFromUrl(p.url);
              return (
                <li
                  key={p.name}
                  className={`rounded-3xl border p-4 shadow-sm hover:scale-105 transition-all duration-200 ${randomColorGenerator(
                    index
                  )}`}
                >
                  <Link
                    href={`/pokemon/${p.name}`}
                    className="flex flex-col items-center gap-2"
                  >
                    <Image
                    //adding the sprite pixel images
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                      alt={p.name}
                      width={120}
                      height={120}
                    />
                    <span className="font-semibold text-black">{nameFormatter(p.name)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* pagination for bottom*/}
          <div className="flex justify-center items-center gap-4 mt-6 pb-10">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className={`px-6 py-2 rounded-lg font-bold transition-all duration-200 ${
                currentPage === 1
                  ? "bg-gray-600 text-gray-300"
                  : "bg-gray-50 text-black hover:bg-gradient-to-br from-sky-200 to-indigo-300 hover:scale-105"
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
              className={`px-6 py-2 rounded-lg font-bold transition-all duration-200 ${
                currentPage === totalPages
                  ? "bg-gray-600 text-gray-300"
                  : "bg-gray-50 text-black hover:bg-gradient-to-br from-sky-200 to-indigo-300 hover:scale-105"
              }`}
            >
              Next
            </button>
          </div>
          
        </div>
        
      )}
    </div>
  );
}
