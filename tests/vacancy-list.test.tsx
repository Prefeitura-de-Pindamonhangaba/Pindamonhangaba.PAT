import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import type { Vacancy } from "../src/modules/vacancies/models/vacancy-schema";
import { VacancyList } from "../src/modules/vacancies/views/vacancy-list";

const rows: Vacancy[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    occupation: "Auxiliar de limpeza",
    openings: 2,
    education: "Fundamental",
    experience: "",
    notes: "",
    filled: false,
    updatedAt: new Date("2026-01-02T10:00:00-03:00"),
  },
];

const filters = { q: "", status: "all" as const, page: 1 };

describe("listagem de vagas", () => {
  test("mantém busca e paginação na rota informada", () => {
    const html = renderToStaticMarkup(
      <VacancyList
        rows={rows}
        filters={filters}
        hasNext
        unavailable={false}
        basePath="/vagas-lista"
      />,
    );
    expect(html).toContain('action="/vagas-lista"');
    expect(html).toContain('href="/vagas-lista?');
    expect(html).toContain("Auxiliar de limpeza");
  });
  test("modo incorporado oculta título e filtros", () => {
    const html = renderToStaticMarkup(
      <VacancyList
        rows={rows}
        filters={filters}
        hasNext
        unavailable={false}
        basePath="/vagas-lista"
        embedded
      />,
    );
    expect(html).not.toContain("<h2");
    expect(html).not.toContain("<form");
    expect(html).toContain('aria-label="Vagas de emprego"');
    expect(html).toContain("Auxiliar de limpeza");
  });
});
