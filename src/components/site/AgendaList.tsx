import type { EventItem } from "@/lib/content";
import { dateParts, formatDate, formatTime } from "@/lib/format";
import { DemoTag } from "./DemoBanner";
import { Clock, Pin } from "./Icons";

export function AgendaList({ events, empty }: { events: EventItem[]; empty?: string }) {
  if (!events.length) return <p className="muted">{empty ?? "Aucun élément."}</p>;
  return (
    <div className="agenda">
      {events.map((e) => {
        const d = dateParts(e.starts_at);
        return (
          <article key={e.id} className="agenda-item">
            <div className="agenda-date" aria-hidden="true">
              <span className="agenda-date__day">{d.day}</span>
              <span className="agenda-date__month">{d.month}</span>
              <span className="agenda-date__year">{d.year}</span>
            </div>
            <div>
              <h3>{e.title}</h3>
              <div className="meta">
                <span style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center" }}>
                  <Clock size={14} />
                  <time dateTime={new Date(e.starts_at).toISOString()}>
                    {formatDate(e.starts_at)} à {formatTime(e.starts_at)}
                  </time>
                  {e.ends_at && new Date(e.ends_at).toDateString() !== new Date(e.starts_at).toDateString() && <> au {formatDate(e.ends_at)}</>}
                </span>
                {e.location && (
                  <span style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center" }}>
                    <Pin size={14} />
                    {e.location}
                  </span>
                )}
                {e.is_demo && <DemoTag />}
              </div>
              {e.description && <p>{e.description}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
