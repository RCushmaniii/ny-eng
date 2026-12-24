// Brand Kit 2.1: the interface text of the scenario layout, in both languages.
//
// Only the words the layout itself adds live here. Everything a scenario says
// (title, setup, challenge, replies, why it works) comes from
// src/data/drive-the-decision/scenarios.ts.
//
// The English entries are the exact strings ScenarioV2.astro printed before it
// took a `lang` prop. Change one and the English page changes.
// Spanish is Mexican Spanish, addressed as "tú" (see AGENTS.md).

export type Lang = "en" | "es";

export interface ScenarioLabels {
  position: (id: number, total: number) => string;
  railNav: string;
  setupHeading: string;
  challengeHeading: string;
  pauseEyebrow: string;
  pauseTitle: string;
  pauseLead: string;
  revealClosed: string;
  revealOpen: string;
  answersLabel: string;
  weakTitle: string;
  weakHint: string;
  weakNoAudio: string;
  modelTitle: string;
  modelHint: string;
  listenIdle: string;
  listenLoading: string;
  listenPlaying: string;
  listenStatus: string;
  listenAside: string;
  whyEyebrow: string;
  whyTitle: string;
  turnEyebrow: string;
  turnTitle: string;
  starter: string;
  roundsLead: string;
  rounds: [string, string, string];
  nextLabel: string;
  pagerNav: string;
  prevScenario: string;
  nextScenario: string;
  overview: string;
  finishWithDrill: string;
  afterAll: (total: number) => string;
  openDrill: string;
  backToOverview: string;
}

export const scenarioLabels: Record<Lang, ScenarioLabels> = {
  en: {
    position: (id, total) => `Scenario ${id} of ${total}`,
    railNav: "All scenarios in this course",
    setupHeading: "The setup",
    challengeHeading: "The challenge",
    pauseEyebrow: "Your move",
    pauseTitle: "Answer out loud before you read on.",
    pauseLead:
      "The question is on the table and the room is waiting. Say what you would say. Then open the answers and compare: the weak default, the model reply, why it works, and your turn to build your own.",
    revealClosed: "I've answered — show me",
    revealOpen: "Hide the answers",
    answersLabel: "The two answers",
    weakTitle: "The weak default",
    weakHint: "What most leaders say when caught off guard.",
    weakNoAudio: "No audio here, on purpose — don't drill the wrong pattern.",
    modelTitle: "The model reply",
    modelHint: "Outcome-first. Structured. Decisive.",
    listenIdle: "Listen to the model delivery",
    listenLoading: "Loading audio…",
    listenPlaying: "Stop playback",
    listenStatus: "Playing",
    listenAside: "Hear the cadence, then say it yourself.",
    whyEyebrow: "The communication strategy",
    whyTitle: "Why it works",
    turnEyebrow: "Your turn",
    turnTitle: "Now build your own.",
    starter: "Starter phrase",
    roundsLead: "Build the response in your head, then say it out loud. Three rounds:",
    rounds: ["Slow", "Natural", "Decisive"],
    nextLabel: "Where to go next",
    pagerNav: "Previous and next scenario",
    prevScenario: "Previous scenario",
    nextScenario: "Next scenario",
    overview: "Overview",
    finishWithDrill: "Finish with the drill",
    afterAll: (total) => `After all ${total} scenarios, install the reflex.`,
    openDrill: "Open the 12-item drill",
    backToOverview: "Back to course overview",
  },
  es: {
    position: (id, total) => `Escenario ${id} de ${total}`,
    railNav: "Todos los escenarios de este curso",
    setupHeading: "El contexto",
    challengeHeading: "El desafío",
    pauseEyebrow: "Te toca",
    pauseTitle: "Responde en voz alta antes de seguir leyendo.",
    pauseLead:
      "La pregunta está sobre la mesa y la sala espera. Di lo que dirías. Después abre las respuestas y compara: la respuesta débil por defecto, la respuesta modelo, por qué funciona y tu turno de construir la tuya.",
    revealClosed: "Ya respondí — muéstrame",
    revealOpen: "Ocultar las respuestas",
    answersLabel: "Las dos respuestas",
    weakTitle: "La respuesta débil por defecto",
    weakHint: "Lo que dicen la mayoría de los líderes cuando los toman desprevenidos.",
    weakNoAudio: "Aquí no hay audio, a propósito — no practiques el patrón equivocado.",
    modelTitle: "La respuesta modelo",
    modelHint: "Outcome-first. Estructurada. Decisiva.",
    listenIdle: "Escucha la entrega modelo",
    listenLoading: "Cargando audio…",
    listenPlaying: "Detener el audio",
    listenStatus: "Reproduciendo",
    listenAside: "Escucha el ritmo y luego dilo tú.",
    whyEyebrow: "La estrategia de comunicación",
    whyTitle: "Por qué funciona",
    turnEyebrow: "Tu turno",
    turnTitle: "Ahora construye la tuya.",
    starter: "Frase de arranque",
    roundsLead: "Construye la respuesta en tu cabeza, luego dila en voz alta. Tres rondas:",
    rounds: ["Lenta", "Natural", "Decisiva"],
    nextLabel: "A dónde ir después",
    pagerNav: "Escenario anterior y siguiente",
    prevScenario: "Escenario anterior",
    nextScenario: "Siguiente escenario",
    overview: "Resumen",
    finishWithDrill: "Termina con el drill",
    afterAll: (total) => `Después de los ${total} escenarios, instala el reflejo.`,
    openDrill: "Abrir el drill de 12 items",
    backToOverview: "Volver al curso",
  },
};
