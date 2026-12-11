import { publicVacancies } from "@/modules/vacancies/controllers/vacancy-controller";
import { PublicationDate } from "@/modules/vacancies/views/publication-date";
import { VacancyList } from "@/modules/vacancies/views/vacancy-list";

export const dynamic = "force-dynamic";

export const metadata = { title: "Lista de vagas" };

export default async function VacanciesListing({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const data = await publicVacancies(query);
  return (
    <main id="conteudo" className="container content embed">
      <PublicationDate date={data.updatedAt} />
      <VacancyList {...data} basePath="/vagas-lista" embedded />
    </main>
  );
}
