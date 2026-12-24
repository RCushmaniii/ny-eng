// The start screen, in both languages. Spanish is Mexican Professional Spanish, addressed as "tú".
const en = {
  title: "Real conversations. Real confidence.",
  promise:
    "Practice a realistic workplace conversation with an AI colleague and get personalized English coaching.",
  kind: "Workplace challenge",
  time: "About 2 min",
  skill: "Manage expectations without overpromising",
  situationTitle: "The situation",
  situation:
    "Ben wants to promise a customer a Monday launch. You’re in charge of testing, and it won’t finish until Thursday.",
  missionTitle: "Your mission",
  mission: ["Explain why Monday isn’t guaranteed.", "Tell Ben when you’ll give him an update."],
  start: "Start conversation",
  type: "Practice by typing instead",
  ease: "Ben speaks first. You don’t need perfect English.",
  consent:
    "When you start, your words go to OpenAI to run the conversation and coaching. Use made-up details.",
  how: "How it works",
  steps: [
    ["Listen", "Ben starts the conversation."],
    ["Respond", "Speak naturally in English. Mistakes are fine."],
    ["Improve", "Get coaching on your English and your message."],
  ],
  settings: "Privacy and call settings",
  video: "Show Ben on video",
  privacy:
    "OpenAI may keep safety logs for up to 30 days. Your browser may send your speech to its own recognition service. Headphones work best.",
  simli: "Video sends Ben’s generated voice to Simli.",
  quiet: "Quiet mode turns off sound and video.",
};
const es: typeof en = {
  title: "Conversaciones reales. Confianza real.",
  promise:
    "Practica una conversación de trabajo realista con un colega de IA y recibe coaching personalizado de tu inglés.",
  kind: "Reto de trabajo",
  time: "Unos 2 min",
  skill: "Maneja las expectativas sin prometer de más",
  situationTitle: "La situación",
  situation:
    "Ben quiere prometerle a un cliente que lanzan el lunes. Tú estás a cargo de las pruebas y terminan hasta el jueves.",
  missionTitle: "Tu misión",
  mission: [
    "Explica por qué el lunes no está garantizado.",
    "Dile a Ben cuándo le vas a dar una actualización.",
  ],
  start: "Iniciar conversación",
  type: "Prefiero practicar por escrito",
  ease: "Ben habla primero. Tu inglés no tiene que ser perfecto.",
  consent:
    "Al iniciar, tus palabras se envían a OpenAI para la conversación y el coaching. Usa datos ficticios.",
  how: "Cómo funciona",
  steps: [
    ["Escucha", "Ben inicia la conversación en inglés."],
    ["Responde", "Habla en inglés con naturalidad. Está bien equivocarse."],
    ["Mejora", "Recibe coaching sobre tu inglés y tu mensaje."],
  ],
  settings: "Privacidad y ajustes de la llamada",
  video: "Ver a Ben en video",
  privacy:
    "OpenAI puede guardar registros de seguridad hasta por 30 días. Tu navegador puede enviar tu voz a su propio servicio de reconocimiento. Funciona mejor con audífonos.",
  simli: "El video envía la voz generada de Ben a Simli.",
  quiet: "El modo silencioso apaga el sonido y el video.",
};
export const welcome = { en, es };
