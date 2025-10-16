import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { useRouter } from "next/router";
import type { Move } from "@/data/models/move";
import { formatFlavorText, formatPokemonName } from "@/utils/flavor-text-formatter";

export const getServerSideProps: GetServerSideProps<{
  move: Move;
  description: string;
}> = async (ctx) => {
  const { name } = ctx.params as { name: string };

  const res = await fetch(
    `https://pokeapi.co/api/v2/move/${encodeURIComponent(name)}`
  );

  if (!res.ok) return { notFound: true };

  const move: Move = await res.json();
  const description = formatFlavorText(move.flavor_text_entries.find((e) => e.language.name === "en")?.flavor_text ?? "");

  return { props: { move, description } };
};

export default function MoveDetail({
  move,
  description,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="mx-auto max-w-4xl">
        {/* header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-extrabold">
            {formatPokemonName(move.name)}
          </h1>

          {/* back button */}
          <button
            onClick={() =>
              router.back() 
            }
            className="px-4 py-2 rounded-lg bg-gray-100 text-black font-semibold hover:scale-105 transition"
          >
            Back
          </button>
        </div>

        <div className="bg-gray-50 text-black rounded-3xl p-9 space-y-6">
          {/* stats */}
          <div className="flex flex-wrap items-center gap-7">
            <span className="px-3 py-2 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white font-semibold">
              Type: {formatPokemonName(move.type.name)}
            </span>
            <span className="px-3 py-2 rounded-lg bg-gradient-to-br from-sky-200 to-indigo-300 font-semibold">
              Class: {formatPokemonName(move.damage_class.name)}
            </span>
            <span className="px-3 py-2 rounded-lg bg-gradient-to-br from-sky-200 to-indigo-300 font-semibold">
              Power: {move.power ?? "N/A"}
            </span>
            <span className="px-3 py-2 rounded-lg bg-gradient-to-br from-sky-200 to-indigo-300 font-semibold">
              Accuracy: {move.accuracy ?? "N/A"}
            </span>
            <span className="px-3 py-2 rounded-lg bg-gradient-to-br from-sky-200 to-indigo-300 font-semibold">
              PP: {move.pp}
            </span>
          </div>

          {/* Description (does it need flavortext?) */}
          <div>
            <h2 className="font-bold mb-2 text-xl border-b border-gray-400">Description</h2>
            <p className="leading-relaxed">
              {formatFlavorText(description)}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
