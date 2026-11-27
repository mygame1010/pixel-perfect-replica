import { useState, useRef } from "react";
import { Play, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import liveVideo from "@/assets/live-performance.mp4.asset.json";
import highlightsVideo from "@/assets/event-highlights.mp4.asset.json";
import livePoster from "@/assets/live-performance-poster.jpg.asset.json";
import highlightsPoster from "@/assets/event-highlights-poster.jpg.asset.json";
import presentationVideo from "@/assets/event-presentation.mp4.asset.json";
import presentationPoster from "@/assets/event-presentation-poster.jpg.asset.json";

function VideoCard({
  title,
  subtitle,
  duration,
  src,
  poster,
}: {
  title: string;
  subtitle: string;
  duration: string;
  src: string;
  poster: string;
}) {
  const [started, setStarted] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  async function play() {
    setStarted(true);
    if (video.current) {
      video.current.src = src;
      video.current.controls = true;
      try {
        await video.current.play();
      } catch {
        /* Native controls remain available when playback is blocked. */
      }
    }
  }
  return (
    <article className="video-card">
      <div className="video-visual">
        <video
          ref={video}
          preload="none"
          poster={poster}
          playsInline
          aria-label={title}
          controls={started}
        />
        {!started && (
          <Button
            variant="video"
            className="video-play"
            aria-label={`Reproducir ${title}`}
            onClick={play}
          >
            <img src={poster} alt="" loading="lazy" />
            <span className="play-circle">
              <Play className="size-6" />
            </span>
          </Button>
        )}
      </div>
      <div className="video-caption">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <span>{duration}</span>
      </div>
    </article>
  );
}
export function WorkGallery() {
  const [category, setCategory] = useState("events");
  return (
    <>
      <div className="gallery-tabs" role="tablist" aria-label="Categorías de trabajos">
        <Button
          role="tab"
          aria-selected={category === "events"}
          aria-controls="work-panel"
          variant={category === "events" ? "secondary" : "outline"}
          onClick={() => setCategory("events")}
        >
          Eventos y entretenimiento
        </Button>
        <Button
          role="tab"
          aria-selected={category === "technical"}
          aria-controls="work-panel"
          variant={category === "technical" ? "secondary" : "outline"}
          onClick={() => setCategory("technical")}
        >
          Servicio técnico
        </Button>
      </div>
      <div id="work-panel" role="tabpanel">
        {category === "events" ? (
          <div className="gallery-grid">
            <VideoCard
              title="Música en vivo, momentos reales"
              subtitle="Presentación y sonido profesional"
              duration="1:00"
              src={liveVideo.url}
              poster={livePoster.url}
            />
            <VideoCard
              title="Así se viven nuestros eventos"
              subtitle="Música, iluminación y entretenimiento"
              duration="0:10"
              src={highlightsVideo.url}
              poster={highlightsPoster.url}
            />
            <VideoCard
              title="Entretenimiento en primera persona"
              subtitle="Animación y ambiente en eventos reales"
              duration="0:42"
              src={presentationVideo.url}
              poster={presentationPoster.url}
            />
          </div>
        ) : (
          <div className="gallery-empty">
            <Wrench />
            <h3>Trabajos de servicio técnico</h3>
            <p>Próximamente, fotografías y videos de reparaciones y mantenimiento.</p>
          </div>
        )}
      </div>
    </>
  );
}
