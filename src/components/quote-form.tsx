import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business, createQuoteUrl } from "@/lib/business";

export function QuoteForm() {
  const [service, setService] = useState("servicio técnico");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = createQuoteUrl({
      service,
      name: String(data.get("name") ?? ""),
      town: String(data.get("town") ?? ""),
      description: String(data.get("description") ?? ""),
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <form className="quote-form" onSubmit={submit}>
      <h3>Cuéntame qué necesitas</h3>
      <div className="form-field">
        <label htmlFor="service">¿Qué servicio buscas?</label>
        <select id="service" value={service} onChange={(event) => setService(event.target.value)}>
          <option value="servicio técnico">Servicio técnico electromecánico</option>
          <option value="un evento">Eventos y entretenimiento</option>
        </select>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Tu nombre</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Nombre y apellido"
            required
            maxLength={100}
          />
        </div>
        <div className="form-field">
          <label htmlFor="town">Comuna</label>
          <input
            id="town"
            name="town"
            autoComplete="address-level2"
            placeholder="¿Dónde necesitas el servicio?"
            list="towns"
            required
            maxLength={100}
          />
          <datalist id="towns">
            {business.towns.map((town) => (
              <option key={town} value={town} />
            ))}
          </datalist>
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="description">¿En qué te puedo ayudar?</label>
        <textarea
          id="description"
          name="description"
          placeholder={
            service === "servicio técnico"
              ? "Indica el equipo, la marca y el problema que presenta…"
              : "Cuéntame la fecha, el lugar y el tipo de evento…"
          }
          required
          maxLength={2000}
        />
      </div>
      <Button type="submit" variant="whatsapp" size="lg" className="w-full">
        <MessageCircle /> Cotizar por WhatsApp <ArrowUpRight />
      </Button>
      <p className="form-note">
        Tu solicitud se enviará directamente a Maickel por WhatsApp.
        <br />
        Sin compromisos, con atención personalizada.
      </p>
    </form>
  );
}
