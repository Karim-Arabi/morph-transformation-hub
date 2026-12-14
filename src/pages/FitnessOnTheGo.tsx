import { useEffect } from "react";
import { Link } from "react-router-dom";
import { PlayCircle } from "lucide-react";
import logo from "@/assets/logo.png";
import FooterSection from "@/components/FooterSection";

type Exercise = { name: string; sets: string; reps: string; videoUrl?: string };
type Section = { id: string; title: string; exercises: Exercise[] };

// Replace placeholders with the finalized workout; add videoUrl to make "Watch demo" clickable.
const placeholder = (n: number): Exercise[] =>
  Array.from({ length: n }, (_, i) => ({ name: `Exercise ${i + 1}`, sets: "—", reps: "—" }));

const sections: Section[] = [
  { id: "warm-up", title: "Warm-Up", exercises: placeholder(3) },
  { id: "upper-body", title: "Upper Body", exercises: placeholder(3) },
  { id: "lower-body", title: "Lower Body", exercises: placeholder(3) },
  { id: "core", title: "Core", exercises: placeholder(3) },
];

const FitnessOnTheGo = () => {
  useEffect(() => {
    document.title = "Fitness on the Go | Morph Mind & Body";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => { meta.remove(); };
  }, []);

  return (
    <main className="bg-background min-h-screen">
      <header className="flex items-center justify-center px-6 py-6 border-b border-border/20">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Morph Mind & Body logo" className="h-8 md:h-10 w-auto" />
          <span className="text-lg md:text-2xl font-semibold tracking-wide text-foreground">
            MORPH <span className="text-primary">MIND & BODY</span>
          </span>
        </Link>
      </header>

      <section className="px-5 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="h-px w-16 bg-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="text-gradient">Fitness on the Go</span>
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            [Introduction coming soon]
          </p>
        </div>

        <nav aria-label="Workout sections" className="max-w-3xl mx-auto mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}
              className="text-center px-3 py-3 border border-primary/40 text-xs font-medium tracking-widest uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              {s.title}
            </a>
          ))}
        </nav>

        <div className="max-w-3xl mx-auto mt-12 space-y-12">
          {sections.map((s, idx) => (
            <section key={s.id} id={s.id} className="scroll-mt-6">
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-sm text-primary font-medium">0{idx + 1}</span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">{s.title}</h2>
              </div>
              <ul className="space-y-3">
                {s.exercises.map((ex, i) => (
                  <li key={i} className="border border-border/40 bg-card/40 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{ex.name}</p>
                      <p className="text-sm text-muted-foreground">Sets: {ex.sets} · Reps: {ex.reps}</p>
                    </div>
                    {ex.videoUrl ? (
                      <a href={ex.videoUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                        <PlayCircle className="h-5 w-5" /> Watch demo
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground/70">
                        <PlayCircle className="h-5 w-5" /> Demo coming soon
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <FooterSection />
    </main>
  );
};

export default FitnessOnTheGo;
