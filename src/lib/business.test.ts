import { describe, expect, it } from "vitest";
import { business, createQuoteUrl } from "./business";
describe("Datos comerciales y cotización", () => {
  it("permite eventos de hasta 300 personas", () => {
    expect(business.eventCapacity).toBe(300);
  });
  it("ofrece hasta 12 cuotas de crédito", () => {
    expect(business.creditInstallments).toBe(12);
  });
  it("incluye las ocho zonas indicadas", () => {
    expect(business.towns).toEqual([
      "Concón",
      "Viña del Mar",
      "Valparaíso",
      "Reñaca",
      "Quilpué",
      "Quillota",
      "Limache",
      "Quintero",
    ]);
  });
  it("envía los cuatro datos al WhatsApp de Maickel", () => {
    const url = new URL(
      createQuoteUrl({
        service: "un evento",
        name: " Ana ",
        town: "Concón",
        description: "DJ para celebración de 80 personas",
      }),
    );
    expect(url.pathname).toBe("/56933161561");
    expect(url.searchParams.get("text")).toBe(
      "Hola Maickel, me gustaría cotizar un evento.\n\nNombre: Ana\nComuna: Concón\nSolicitud: DJ para celebración de 80 personas",
    );
  });
});
