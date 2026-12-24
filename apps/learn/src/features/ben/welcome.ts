// The start screen, in both languages. Spanish is Mexican Professional Spanish, addressed as "tú".
// "rewards" may name only what server/coach.mjs really returns.
const en = {
  title: "Practice real workplace conversations in English.",
  promise:
    "Speak with an AI colleague and get personalized feedback on your English and how you communicate.",
  how: "How it works",
  steps: [
    ["Listen", "Ben starts the call"],
    ["Respond", "Answer in English"],
    ["Improve", "Get your coaching"],
  ],
  kind: "Workplace challenge",
  time: "2 min",
  skill: "Manage expectations without overpromising",
  situationTitle: "The situation",
  situation:
    "Ben wants to promise a customer a Monday launch. You’re in charge of testing, and it won’t finish until Thursday.",
  missionTitle: "Your mission",
  mission: ["Explain why Monday isn’t guaranteed.", "Tell Ben when you’ll give him an update."],
  ease: "Ben speaks first. You don’t need perfect English.",
  start: "Start conversation",
  type: "Practice by typing instead",
  consent:
    "When you start, your words go to OpenAI to run the conversation and coaching. Use made-up details.",
  after: "After the conversation, you get coaching on",
  rewards: [
    ["Your English", "What already works and what to improve next."],
    ["Your communication", "How well you worked through the problem with Ben."],
    ["A stronger way to say it", "Your own idea, in words that carry more influence."],
  ],
  settings: "Privacy and call settings",
  video: "Show Ben on video",
  privacy:
    "OpenAI may keep safety logs for up to 30 days. Your browser may send your speech to its own recognition service. We count visits and finished calls, never who you are or what you say. Headphones work best.",
  simli: "Video sends Ben’s generated voice to Simli.",
  quiet: "“Hide rewards” in the menu also turns off sound and video.",
  allow: "Allow the microphone if your browser asks…",
  calling: "Calling Ben…",
  blocked: "The microphone is not available. You can type your replies.",
  failed: "The call didn’t connect. Press Start conversation to try again.",
  taken:
    "Only one conversation can run at a time. End the other one, or try again in a few minutes.",
  free: "End the call in the other tab",
  freed: "The other call was asked to end. Press Start conversation to try again.",
};
const es: typeof en = {
  title: "Practica conversaciones profesionales en inglés.",
  promise:
    "Habla con un colega virtual con IA y recibe retroalimentación personalizada sobre tu inglés y tu forma de comunicarte.",
  how: "Cómo funciona",
  steps: [
    ["Escucha", "Ben inicia la llamada"],
    ["Responde", "Contesta en inglés"],
    ["Mejora", "Recibe retroalimentación"],
  ],
  kind: "Reto profesional",
  time: "2 min",
  skill: "Maneja expectativas sin comprometerte de más",
  situationTitle: "La situación",
  situation:
    "Ben quiere asegurarle a un cliente que el lanzamiento será el lunes. Tú estás a cargo de las pruebas, que no terminarán hasta el jueves.",
  missionTitle: "Tu misión",
  mission: [
    "Explica por qué todavía no puedes confirmar el lunes.",
    "Dile a Ben cuándo podrás darle una respuesta más concreta.",
  ],
  ease: "La conversación será en inglés. Ben habla primero y tu inglés no tiene que ser perfecto.",
  start: "Iniciar conversación",
  type: "Prefiero practicar por escrito",
  consent:
    "Al iniciar, tus palabras se envían a OpenAI para la conversación y la retroalimentación. Usa datos ficticios.",
  after: "Después de la conversación recibes retroalimentación, en inglés, sobre",
  rewards: [
    ["Tu inglés", "Lo que ya haces bien y lo siguiente que conviene mejorar."],
    ["Tu comunicación", "Qué tan bien resolviste la situación con Ben."],
    ["Una forma más convincente de decirlo", "Tu misma idea, con palabras que influyen más."],
  ],
  settings: "Privacidad y ajustes de la llamada",
  video: "Ver a Ben en video",
  privacy:
    "OpenAI puede guardar registros de seguridad hasta por 30 días. Tu navegador puede enviar tu voz a su propio servicio de reconocimiento. Contamos visitas y llamadas terminadas, nunca quién eres ni lo que dices. Funciona mejor con audífonos.",
  simli: "El video envía la voz generada de Ben a Simli.",
  quiet: "“Ocultar recompensas” en el menú también apaga el sonido y el video.",
  allow: "Permite el micrófono si tu navegador lo pide…",
  calling: "Llamando a Ben…",
  blocked: "El micrófono no está disponible. Puedes escribir tus respuestas.",
  failed: "La llamada no se conectó. Presiona Iniciar conversación para intentarlo de nuevo.",
  taken:
    "Solo puede haber una conversación a la vez. Termina la otra o inténtalo de nuevo en unos minutos.",
  free: "Terminar la llamada en la otra pestaña",
  freed:
    "Se pidió terminar la otra llamada. Presiona Iniciar conversación para intentarlo de nuevo.",
};
export const welcome = { en, es };
