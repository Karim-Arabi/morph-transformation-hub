import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock3, PlayCircle } from "lucide-react";
import logo from "@/assets/logo.png";
import FooterSection from "@/components/FooterSection";
import squatLateralLegRaise from "@/assets/squat-lateral-leg-raise.mov.asset.json";
import squatLateralLegRaisePreview from "@/assets/squat-lateral-leg-raise-preview.jpg.asset.json";
import bandedLateralWalk from "@/assets/banded-lateral-walk.mov.asset.json";
import bandedLateralWalkPreview from "@/assets/banded-lateral-walk-preview.jpg.asset.json";
import lateralWeightShift from "@/assets/lateral-weight-shift.mov.asset.json";
import lateralWeightShiftPreview from "@/assets/lateral-weight-shift-preview.jpg.asset.json";
import standingHamstringCurl from "@/assets/standing-hamstring-curl.mov.asset.json";
import standingHamstringCurlPreview from "@/assets/standing-hamstring-curl-preview.jpg.asset.json";
import lowPlankLegLift from "@/assets/low-plank-leg-lift.mov.asset.json";
import lowPlankLegLiftPreview from "@/assets/low-plank-leg-lift-preview.jpg.asset.json";
import overheadBandPassThrough from "@/assets/overhead-band-pass-through.mov.asset.json";
import overheadBandPassThroughPreview from "@/assets/overhead-band-pass-through-preview.jpg.asset.json";
import singleArmBandedLowRow from "@/assets/single-arm-banded-low-row.mov.asset.json";
import singleArmBandedLowRowPreview from "@/assets/single-arm-banded-low-row-preview.jpg.asset.json";
import tricepsOriginal from "@/assets/triceps-original.mov.asset.json";
import tricepsCanva from "@/assets/triceps-canva.mp4.asset.json";
import originalPreview from "@/assets/triceps-original-preview.jpg.asset.json";
import canvaPreview from "@/assets/triceps-canva-preview.jpg.asset.json";
import bandedBicycleCrunch from "@/assets/banded-bicycle-crunch.mov.asset.json";
import bandedBicycleCrunchPreview from "@/assets/banded-bicycle-crunch-preview.jpg.asset.json";

type Demonstration = { label?: string; url: string; poster: string };
type Exercise = { name: string; instructions: string; videoUrl?: string; demonstrations?: Demonstration[] };

const exercises: Exercise[] = [
  { name: "Squat to Lateral Leg Raise", instructions: "Place the band just above your knees. Start with your feet hip-width apart. Squat, stand tall and lift one leg out to the side. Alternate sides.", demonstrations: [
    { url: squatLateralLegRaise.url, poster: squatLateralLegRaisePreview.url },
  ] },
  { name: "Banded Lateral Walk", instructions: "Place the band above your knees. Slightly bend your knees and take two steps to one side and two steps back, maintaining tension on the band.", demonstrations: [
    { url: bandedLateralWalk.url, poster: bandedLateralWalkPreview.url },
  ] },
  { name: "Lateral Weight Shift", instructions: "Start with your feet wide and the band above your knees. Bend one knee as you shift your weight to that side, then alternate sides.", demonstrations: [
    { url: lateralWeightShift.url, poster: lateralWeightShiftPreview.url },
  ] },
  { name: "Standing Hamstring Curl", instructions: "Place the band under one heel and around the opposite ankle. Bring your heel toward your glutes while keeping your thighs aligned.", demonstrations: [
    { url: standingHamstringCurl.url, poster: standingHamstringCurlPreview.url },
  ] },
  { name: "Low Plank Leg Lift", instructions: "Place the band around your ankles and hold a forearm plank with your feet hip-width apart. Maintain tension on the band as you alternate lifting each leg, keeping your hips stable.", demonstrations: [
    { url: lowPlankLegLift.url, poster: lowPlankLegLiftPreview.url },
  ] },
  { name: "Push-Up to Hand Tap-Outs", instructions: "Place the band around your wrists with your hands shoulder-width apart, maintaining tension. Perform a push-up, then step each hand out to the side and back while holding a strong plank." },
  { name: "Overhead Band Pass-Through", instructions: "Place the band around your wrists and extend your arms in front of your chest. Maintain outward tension as you bring your arms overhead and behind your head, then return to the starting position.", demonstrations: [
    { url: overheadBandPassThrough.url, poster: overheadBandPassThroughPreview.url },
  ] },
  { name: "Single-Arm Banded Low Row", instructions: "Step into the band with one foot and hinge forward. Grasp the band with your hand on the same side. Pull toward your waist, keeping your elbow close and squeezing your shoulder blade back.", demonstrations: [
    { url: singleArmBandedLowRow.url, poster: singleArmBandedLowRowPreview.url },
  ] },
  { name: "Single-Arm Triceps Extension", instructions: "Anchor the band against your chest with one hand. With the opposite hand, press the band downward until your arm is straight, keeping your elbow close to your body.", demonstrations: [
    { label: "Version 1 · Original", url: tricepsOriginal.url, poster: originalPreview.url },
    { label: "Version 2 · Canva", url: tricepsCanva.url, poster: canvaPreview.url },
  ] },
  { name: "Banded Bicycle Crunch", instructions: "Place the band around the arches of your feet. Lie on your back and alternate bringing your opposite elbow and knee toward each other while extending the other leg.", demonstrations: [
    { url: bandedBicycleCrunch.url, poster: bandedBicycleCrunchPreview.url },
  ] },
];

const warmUp = ["Arm circles", "Standing torso rotations", "Standing hip openers", "Bodyweight squats", "Alternating reverse lunges"];
const coolDown = ["Standing quadriceps stretch", "Hamstring stretch", "Standing figure-four stretch", "Cross-body shoulder stretch", "Overhead triceps stretch"];
const sections = [
  { id: "warm-up", title: "Warm-Up" },
  { id: "full-body-circuit", title: "Full-Body Circuit" },
  { id: "cool-down", title: "Cool-Down" },
];

const FitnessOnTheGo = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Fitness on the Go | Morph Mind & Body";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => { meta.remove(); document.title = previousTitle; };
  }, []);

  return (
    <main className="bg-background min-h-screen">
      <header className="flex items-center justify-center px-5 py-6 border-b border-border/20">
        <Link to="/" className="flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
          <img src={logo} alt="Morph Mind & Body logo" className="h-8 md:h-10 w-auto" />
          <span className="text-lg md:text-2xl font-semibold tracking-wide text-foreground">
            MORPH <span className="text-primary">MIND & BODY</span>
          </span>
        </Link>
      </header>

      <section className="px-5 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="h-px w-16 bg-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">Fitness on the Go</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            20 minutes · 3 resistance bands · No gym needed
          </p>
          <div className="mt-8 space-y-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            <p className="font-semibold text-foreground">Welcome to Fitness on the Go!</p>
            <p>Life doesn’t always go according to plan, but that doesn’t mean your fitness goals have to take a back seat.</p>
            <p>Grab your bands and give me 20 minutes! I’ve designed a full-body workout to help you stay strong, feel great and stay on track wherever life takes you.</p>
            <p className="text-primary">With love,<br />Mona</p>
          </div>
        </div>

        <nav aria-label="Workout sections" className="max-w-3xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}
              className="text-center px-3 py-4 border border-primary/40 text-xs font-medium tracking-widest uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
              {s.title}
            </a>
          ))}
        </nav>

        <div className="max-w-3xl mx-auto mt-12 space-y-12 md:space-y-16">
          <section id="warm-up" aria-labelledby="warm-up-title" className="scroll-mt-6 border border-border/40 bg-card/40 rounded-lg p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 id="warm-up-title" className="text-2xl md:text-3xl font-bold text-foreground">Warm-Up</h2>
              <span className="inline-flex items-center gap-2 text-sm text-primary"><Clock3 aria-hidden="true" className="h-4 w-4" />2 Minutes</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">Prepare your body for movement with a combination of:</p>
            <ul className="list-disc pl-5 mt-4 space-y-2 text-foreground marker:text-primary">
              {warmUp.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </section>

          <section id="full-body-circuit" aria-labelledby="circuit-title" className="scroll-mt-6">
            <h2 id="circuit-title" className="text-2xl md:text-3xl font-bold text-foreground mb-5">Full-Body Circuit</h2>
            <div className="border-l-2 border-primary pl-5 space-y-3 text-muted-foreground leading-relaxed mb-8">
              <p>Perform <strong className="text-foreground font-semibold">10 reps</strong> of each exercise (per side where applicable). Complete <strong className="text-foreground font-semibold">2–3 rounds</strong>, choosing a resistance band appropriate for your fitness level.</p>
              <p>Aim to flow from one exercise to the next with minimal interruption, resting between rounds.</p>
            </div>
            <ol className="space-y-4">
              {exercises.map((exercise, index) => (
                <li key={exercise.name} className="border border-border/40 bg-card/40 rounded-lg p-5 sm:p-6">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span aria-hidden="true" className="text-sm text-primary font-medium shrink-0">{String(index + 1).padStart(2, "0")}.</span>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground">{exercise.name}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{exercise.instructions}</p>
                  <div className="mt-4 pt-4 border-t border-border/30">
                    {exercise.demonstrations ? (
                      <div>
                        {exercise.demonstrations.length > 1 && (
                          <p className="text-sm text-muted-foreground mb-4">Compare both demonstration versions below.</p>
                        )}
                        <div className={exercise.demonstrations.length > 1 ? "grid grid-cols-1 sm:grid-cols-2 gap-5" : "mx-auto max-w-sm"}>
                          {exercise.demonstrations.map((demo) => (
                            <figure key={demo.label ?? demo.url} className="min-w-0">
                              {demo.label && <figcaption className="text-sm font-medium text-primary mb-3">{demo.label}</figcaption>}
                              <video
                                controls
                                muted
                                playsInline
                                preload="none"
                                src={demo.url}
                                poster={demo.poster}
                                aria-label={`${exercise.name}${demo.label ? `: ${demo.label}` : " demonstration"}`}
                                className="w-full aspect-[9/16] object-contain bg-background rounded-lg border border-border/40"
                              >
                                Your browser does not support embedded video. <a href={demo.url}>Open demonstration</a>.
                              </video>
                            </figure>
                          ))}
                        </div>
                      </div>
                    ) : exercise.videoUrl ? (
                      <a href={exercise.videoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Watch demo: ${exercise.name} (opens in a new tab)`}
                        className="inline-flex items-center gap-2 min-h-11 text-sm font-medium text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
                        <PlayCircle aria-hidden="true" className="h-5 w-5" /> Watch demo
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                        <PlayCircle aria-hidden="true" className="h-5 w-5" /> Demo coming soon
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="cool-down" aria-labelledby="cool-down-title" className="scroll-mt-6 border border-border/40 bg-card/40 rounded-lg p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 id="cool-down-title" className="text-2xl md:text-3xl font-bold text-foreground">Cool-Down</h2>
              <span className="inline-flex items-center gap-2 text-sm text-primary"><Clock3 aria-hidden="true" className="h-4 w-4" />2 Minutes</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">Finish your workout with a few gentle stretches:</p>
            <ul className="list-disc pl-5 mt-4 space-y-2 text-foreground marker:text-primary">
              {coolDown.map((name) => <li key={name}>{name}</li>)}
            </ul>
            <p className="mt-5 text-muted-foreground leading-relaxed">Breathe deeply and hold each stretch without bouncing.</p>
          </section>
        </div>
      </section>

      <FooterSection />
    </main>
  );
};

export default FitnessOnTheGo;
