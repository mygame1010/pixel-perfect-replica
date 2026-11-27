export const business = {
  name: "Maickel Letelier",
  phone: "+56 9 3316 1561",
  whatsapp: "https://wa.link/d8sf1m",
  whatsappNumber: "56933161561",
  eventCapacity: 300,
  creditInstallments: 12,
  towns: [
    "Concón",
    "Viña del Mar",
    "Valparaíso",
    "Reñaca",
    "Quilpué",
    "Quillota",
    "Limache",
    "Quintero",
  ],
};
export type QuoteRequest = { service: string; name: string; town: string; description: string };
export function createQuoteUrl(request: QuoteRequest) {
  const message = `Hola Maickel, me gustaría cotizar ${request.service}.\n\nNombre: ${request.name.trim()}\nComuna: ${request.town.trim()}\nSolicitud: ${request.description.trim()}`;
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
export function serviceQuoteUrl(service: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(`Hola Maickel, me gustaría cotizar ${service}.`)}`;
}
