import Image from "next/image";
import Link from "next/link";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import type { Pokemon } from "@/data/models/pokemon";
import type { PokemonSpecies } from "@/data/models/pokemon-species";
import { formatFlavorText, formatPokemonName } from "@/utils/flavor-text-formatter";
import router from "next/router";


export const getServerSideProps: GetServerSideProps<{
  pokemon: Pokemon;
  species: PokemonSpecies;
  description: string;
}> = async (ctx) => {
  const { name } = ctx.params as { name: string };

  const [pokemonRes, speciesRes] = await Promise.all([
    fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`),
    fetch(`https://pokeapi.co/api/v2/pokemon-species/${encodeURIComponent(name)}`),
  ]);

  if (!pokemonRes.ok || !speciesRes.ok) return { notFound: true };

  const pokemon: Pokemon = await pokemonRes.json();
  const species: PokemonSpecies = await speciesRes.json();

  const description = formatFlavorText(
    species.flavor_text_entries.find((e) => e.language.name === "en")?.flavor_text ?? ""
  );

  return { props: { pokemon, species, description } };
};

export default function PokemonDetail({
  pokemon,
  species,
  description,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-extrabold tracking-tight">
            {/*adding a space between name and id number */}
            {formatPokemonName(pokemon.name)}{" "}
            <span className="text-gray-400">#{pokemon.id}</span>
          </h1>
          <button
            onClick={() => router.push("/")}
            className="bg-gray-100 text-black px-4 py-2 rounded-lg font-semibold hover:scale-105 transition"
          > 
            Back
          </button>
        </div>

        {/* Details page */}
        <div className="grid grid-cols-5 gap-6">
          {/* left side */}
          <div className="col-span-2">
            <div className="bg-gray-50 rounded-3xl p-4 flex flex-col items-center text-black">
              {/*type(s)*/}
              <div className="flex flex-wrap gap-2 pb-4">
                {pokemon.types.map((t) => (
                  <span
                    key={t.type.name}
                    className="px-3 py-1 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 font-semibold text-lg text-white"
                  >
                    {formatPokemonName(t.type.name)}
                  </span>
                ))}
              </div>
              <Image
                src={
                  //better quality for blown up
                  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
                }
                alt={pokemon.name}
                width={300}
                height={300}
                className="object-fill"
                priority
              />

              {/* description */}
              <div className="mt-4 w-full">
                <h2 className="font-bold mb-2 text-lg">Description</h2>
                <p className="leading-relaxed">
                  {description}
                </p>
              </div>

              {/* evolved from if relevant */}
              {species.evolves_from_species?.name && (
                <div className="mt-4 w-full">
                  <h3 className="font-bold mb-1 text-lg">Evolved From</h3>
                  {/*links to the other pokemon */}
                  <Link
                    href={`/pokemon/${species.evolves_from_species.name}`}
                    className="underline hover:text-blue-500"
                  >
                    {formatPokemonName(species.evolves_from_species.name)}
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* right side*/}
          <div className="col-span-3 space-y-6">
            {/* stats */}
            <div className="bg-gray-100 text-black rounded-3xl p-4">
              <h2 className="font-bold mb-3 text-lg ">Base Stats</h2>
              {/*https://v2.tailwindcss.com/docs/divide-style */}
              <ul className="divide-y divide-gray-400">
                {pokemon.stats.map((s) => (
                  <li
                    key={s.stat.name}
                    className="py-2 flex justify-between items-center"
                  >
                    <span className="font-semibold">
                      {formatPokemonName(s.stat.name)}
                    </span>
                    <span>{s.base_stat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* moves */}
            <div className="bg-gray-100 text-black rounded-3xl p-4">
              <div className="mb-2 flex justify-between items-center">
                <h2 className="font-bold mb-1 text-lg ">Moves</h2>
                <span className="text-sm mb-1 text-gray-600">
                  {pokemon.moves.length} total moves
                </span>
              </div>

          {/*overflow for scrollable feature */}
          <div className="max-h-60 overflow-y-auto pr-2">
              <ul className="grid grid-cols-4 gap-2">
                {pokemon.moves.map((m) => (
                  <li
                    key={m.move.name}
                    className="rounded-lg bg-white border border-gray-300 text-sm font-medium"
                  >
                    <Link
                      href={`/move/${m.move.name}`}
                      className="block px-3 py-2 text-black hover:bg-gradient-to-br from-sky-200 to-indigo-300 text-center"
                    >
                      {formatPokemonName(m.move.name)}
                    </Link>
                  </li>
                ))}
              </ul>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
