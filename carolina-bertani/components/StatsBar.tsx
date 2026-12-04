import { isPending, stats } from "@/content/site";
import { Container } from "./ui/Container";

// Divisores: verticales entre columnas y horizontal entre filas en 2×2.
const dividers = [
  "",
  "border-l",
  "border-t lg:border-l lg:border-t-0",
  "border-l border-t lg:border-t-0",
];

export function StatsBar() {
  return (
    <section aria-labelledby="numeros-titulo" className="bg-cream-200 py-12 md:py-16">
      <h2 id="numeros-titulo" className="sr-only">
        La administración en números
      </h2>
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse items-center gap-3 border-line px-3 py-6 text-center lg:py-2 ${dividers[i]}`}
            >
              <dt className="text-body-secondary">{stat.label}</dt>
              <dd className={isPending(stat.value) ? "font-sans text-base font-semibold text-rose-600" : "text-stat"}>
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
