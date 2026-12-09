// Question-pool variants for the Executive Communication final exam.
// Each slot's original question lives in exam.ts (its id is the slot number);
// these are the extra interchangeable versions. Same skill, same difficulty,
// same format, different scenario. See ExamQuestion in src/data/course/exam.ts.
// Options list the correct answer first; CourseExam shuffles them.
import type { ExamQuestion } from "../course/exam";

export const examVariants: ExamQuestion[] = [
  // ─── Slot 1 (Unit 1, phrasing) — precise verb for the context ───
  {
    id: 101,
    slot: 1,
    unit: 1,
    category: "phrasing",
    prompt:
      "An outage was spreading to other regions, and your team stopped it within the hour. Which verb replaces 'fixed' most precisely? 'We ___ the outage within the hour.'",
    promptEs:
      "Una falla se estaba extendiendo a otras regiones y tu equipo la detuvo en menos de una hora. ¿Qué verbo reemplaza 'fixed' con más precisión? 'We ___ the outage within the hour.'",
    options: [
      { text: "contained", correct: true },
      { text: "sorted out", correct: false },
      { text: "took care of", correct: false },
      { text: "dealt with", correct: false },
    ],
    explanation:
      "'Contained' means you stopped the spread — exactly what happened in that first hour. Unit 1 separates contained (immediate), mitigated (reduced) and resolved (cause eliminated); the other options say something happened without saying what.",
    explanationEs:
      "'Contained' significa que detuviste la propagación, justo lo que pasó en esa primera hora. La Unidad 1 distingue entre contained (inmediato), mitigated (reducido) y resolved (causa eliminada); las otras opciones dicen que algo pasó sin decir qué.",
  },
  {
    id: 102,
    slot: 1,
    unit: 1,
    category: "phrasing",
    prompt:
      "Your team cleared the legal dependency that was stopping delivery. Which verb replaces 'helped' most precisely? 'We ___ delivery by clearing the legal dependency.'",
    promptEs:
      "Tu equipo resolvió la dependencia legal que estaba frenando la entrega. ¿Qué verbo reemplaza 'helped' con más precisión? 'We ___ delivery by clearing the legal dependency.'",
    options: [
      { text: "unblocked", correct: true },
      { text: "helped out with", correct: false },
      { text: "gave a hand with", correct: false },
      { text: "pitched in on", correct: false },
    ],
    explanation:
      "'Unblocked' names the kind of help: removing a barrier. Unit 1 distinguishes supported (guidance), enabled (resources) and unblocked (barrier removal); the other options are generic help.",
    explanationEs:
      "'Unblocked' nombra el tipo de ayuda: quitar un obstáculo. La Unidad 1 distingue entre supported (orientación), enabled (recursos) y unblocked (eliminar barreras); las otras opciones son ayuda genérica.",
  },

  // ─── Slot 2 (Unit 1, phrasing) — full-sentence verb upgrade ───
  {
    id: 201,
    slot: 2,
    unit: 1,
    category: "phrasing",
    prompt:
      "Which version of 'We changed some things and the client was okay with it' sounds most executive?",
    promptEs:
      "¿Qué versión de 'We changed some things and the client was okay with it' suena más ejecutiva?",
    options: [
      {
        text: "We revised the scope, briefed the client, and aligned on expectations.",
        correct: true,
      },
      {
        text: "We changed the scope, talked to the client, and they were okay with it.",
        correct: false,
      },
      {
        text: "We revised the scope, talked to the client, and got their okay on it.",
        correct: false,
      },
      {
        text: "We made a few changes to the scope, and the client was fine with all of that.",
        correct: false,
      },
    ],
    explanation:
      "'Revised', 'briefed' and 'aligned' each name a specific action. The other versions keep at least one generic phrase: 'changed', 'talked to' or 'got their okay'.",
    explanationEs:
      "'Revised', 'briefed' y 'aligned' nombran cada uno una acción concreta. Las otras versiones conservan al menos una frase genérica: 'changed', 'talked to' o 'got their okay'.",
  },
  {
    id: 202,
    slot: 2,
    unit: 1,
    category: "phrasing",
    prompt:
      "Which version of 'The team did good work and we got better results' sounds most executive?",
    promptEs:
      "¿Qué versión de 'The team did good work and we got better results' suena más ejecutiva?",
    options: [
      {
        text: "The team strengthened execution consistency, and performance improved.",
        correct: true,
      },
      {
        text: "The team did really great work, and we got much better results overall.",
        correct: false,
      },
      { text: "The team strengthened execution, and we got a lot better results.", correct: false },
      {
        text: "The team worked very hard this quarter, and performance got better.",
        correct: false,
      },
    ],
    explanation:
      "'Strengthened execution consistency' says what the team actually improved, and 'performance improved' replaces 'got better results'. 'Did good work', 'worked very hard' and 'got better' stay vague.",
    explanationEs:
      "'Strengthened execution consistency' dice qué mejoró realmente el equipo, y 'performance improved' reemplaza a 'got better results'. 'Did good work', 'worked very hard' y 'got better' se quedan en lo vago.",
  },

  // ─── Slot 3 (Unit 2, phrasing) — remove all the filler ───
  {
    id: 301,
    slot: 3,
    unit: 2,
    category: "phrasing",
    prompt:
      "Which version of 'It seems like the team is a little confused' removes the filler completely?",
    promptEs:
      "¿Qué versión de 'It seems like the team is a little confused' elimina el relleno por completo?",
    options: [
      { text: "The team lacks clarity.", correct: true },
      { text: "It seems like the team lacks clarity.", correct: false },
      { text: "The team is a little confused.", correct: false },
      { text: "The team is kind of unclear right now.", correct: false },
    ],
    explanation:
      "'It seems like' and 'a little' are both softeners. 'The team lacks clarity' states the issue directly without sounding harsh.",
    explanationEs:
      "'It seems like' y 'a little' suavizan de más. 'The team lacks clarity' plantea el problema de forma directa sin sonar dura.",
  },
  {
    id: 302,
    slot: 3,
    unit: 2,
    category: "phrasing",
    prompt: "Which version of 'I feel like this might create risk' removes the filler completely?",
    promptEs:
      "¿Qué versión de 'I feel like this might create risk' elimina el relleno por completo?",
    options: [
      { text: "This creates risk.", correct: true },
      { text: "I feel like this creates risk.", correct: false },
      { text: "This might create risk.", correct: false },
      { text: "This could sort of create risk.", correct: false },
    ],
    explanation:
      "'I feel like' and 'might' are both hedges in the original. Unit 2's upgrade is the plain assertion: 'This creates risk.'",
    explanationEs:
      "'I feel like' y 'might' son matices de duda en la frase original. La mejora de la Unidad 2 es la afirmación directa: 'This creates risk.'",
  },

  // ─── Slot 4 (Unit 2, tone) — measured language, not emotion ───
  {
    id: 401,
    slot: 4,
    unit: 2,
    category: "tone",
    prompt:
      "In a board update, you catch yourself about to say 'This is a big problem.' Which replacement sounds most in control?",
    promptEs:
      "En una actualización para el consejo, te das cuenta de que estás por decir 'This is a big problem.' ¿Qué reemplazo suena con más control?",
    options: [
      { text: "This is a significant issue.", correct: true },
      { text: "This is a huge problem.", correct: false },
      { text: "This is a really, really big problem.", correct: false },
      { text: "Honestly, this is kind of a disaster.", correct: false },
    ],
    explanation:
      "Replace emotional scale words like 'big' and 'huge' with measured language. 'Significant issue' signals you've assessed the situation; 'huge' and 'disaster' signal you're overwhelmed.",
    explanationEs:
      "Cambia las palabras emocionales de escala, como 'big' y 'huge', por lenguaje medido. 'Significant issue' indica que ya evaluaste la situación; 'huge' y 'disaster' indican que te rebasó.",
  },
  {
    id: 402,
    slot: 4,
    unit: 2,
    category: "tone",
    prompt:
      "On a call with your regional director, you catch yourself about to say 'We're in trouble.' Which replacement sounds most in control?",
    promptEs:
      "En una llamada con tu director regional, te das cuenta de que estás por decir 'We're in trouble.' ¿Qué reemplazo suena con más control?",
    options: [
      { text: "We are facing operational risk.", correct: true },
      { text: "We're in serious trouble.", correct: false },
      { text: "Honestly, we're in a really bad spot.", correct: false },
      { text: "I'm kind of worried we're in trouble.", correct: false },
    ],
    explanation:
      "'In trouble' is alarm, not analysis. 'We are facing operational risk' names the business exposure in calm, measured terms; the other options add emotion or hedging.",
    explanationEs:
      "'In trouble' es alarma, no análisis. 'We are facing operational risk' nombra la exposición del negocio en términos tranquilos y medidos; las otras opciones agregan emoción o duda.",
  },

  // ─── Slot 5 (Unit 3, structure) — Cause / Action / Outcome ───
  {
    id: 501,
    slot: 5,
    unit: 3,
    category: "structure",
    prompt:
      "In a Cause → Action → Outcome update, which part is this sentence? 'The discrepancies are the result of inconsistent scanning during receiving.'",
    promptEs:
      "En una actualización con el marco Causa → Acción → Resultado, ¿qué parte es esta oración? 'The discrepancies are the result of inconsistent scanning during receiving.'",
    options: [
      { text: "Cause", correct: true },
      { text: "Action", correct: false },
      { text: "Outcome", correct: false },
      { text: "Impact", correct: false },
    ],
    explanation:
      "It names what produced the problem, so it is the Cause. 'Impact' isn't part of this framework; it belongs to Problem → Impact → Solution → Recommendation.",
    explanationEs:
      "Nombra lo que originó el problema, así que es la Causa (Cause). 'Impact' no forma parte de este marco; pertenece a Problema → Impacto → Solución → Recomendación.",
  },
  {
    id: 502,
    slot: 5,
    unit: 3,
    category: "structure",
    prompt:
      "In a Cause → Action → Outcome update, which part is this sentence? 'This will restore on-time shipping within the next two weeks.'",
    promptEs:
      "En una actualización con el marco Causa → Acción → Resultado, ¿qué parte es esta oración? 'This will restore on-time shipping within the next two weeks.'",
    options: [
      { text: "Outcome", correct: true },
      { text: "Cause", correct: false },
      { text: "Action", correct: false },
      { text: "Impact", correct: false },
    ],
    explanation:
      "It says what will result and by when, so it is the Outcome. A clear outcome with a timeline is what makes the listener trust the update.",
    explanationEs:
      "Dice qué se logrará y para cuándo, así que es el Resultado (Outcome). Un resultado claro con un plazo es lo que hace que quien escucha confíe en la actualización.",
  },

  // ─── Slot 6 (Unit 3, structure) — executive connectors ───
  {
    id: 601,
    slot: 6,
    unit: 3,
    category: "structure",
    prompt:
      "Which connector links these two sentences? 'Costs increased beyond plan. ___, we are reviewing cost drivers and identifying savings.'",
    promptEs:
      "¿Qué conector une estas dos oraciones? 'Costs increased beyond plan. ___, we are reviewing cost drivers and identifying savings.'",
    options: [
      { text: "As a result", correct: true },
      { text: "Even so", correct: false },
      { text: "By contrast", correct: false },
      { text: "On the other hand", correct: false },
    ],
    explanation:
      "The review happens because costs rose, so the link is cause and consequence: 'As a result'. 'Even so', 'By contrast' and 'On the other hand' all signal contrast.",
    explanationEs:
      "La revisión ocurre porque los costos subieron, así que la relación es de causa y consecuencia: 'As a result'. 'Even so', 'By contrast' y 'On the other hand' indican contraste.",
  },
  {
    id: 602,
    slot: 6,
    unit: 3,
    category: "structure",
    prompt:
      "Which connector links these two sentences? 'The team struggled with capacity constraints. ___, we added two analysts for the peak period.'",
    promptEs:
      "¿Qué conector une estas dos oraciones? 'The team struggled with capacity constraints. ___, we added two analysts for the peak period.'",
    options: [
      { text: "To address this", correct: true },
      { text: "Despite this", correct: false },
      { text: "In contrast", correct: false },
      { text: "Notwithstanding this", correct: false },
    ],
    explanation:
      "Adding analysts is the response to the capacity problem, so 'To address this' makes the logic visible. 'Despite this', 'In contrast' and 'Notwithstanding this' suggest the action ignores the problem.",
    explanationEs:
      "Sumar analistas es la respuesta al problema de capacidad, así que 'To address this' hace visible la lógica. 'Despite this', 'In contrast' y 'Notwithstanding this' sugieren que la acción ignora el problema.",
  },

  // ─── Slot 7 (Unit 4, tone) — defensive → executive reframing ───
  {
    id: 701,
    slot: 7,
    unit: 4,
    category: "tone",
    prompt:
      "Leadership asks why the rollout missed its target. Which reply reframes without sounding defensive?",
    promptEs:
      "El liderazgo pregunta por qué el despliegue no alcanzó su meta. ¿Qué respuesta replantea la situación sin sonar a la defensiva?",
    options: [
      {
        text: "We executed according to plan, and we're now refining the approach based on new data.",
        correct: true,
      },
      {
        text: "We did everything we could, and the team honestly tried their very best on this one, believe me.",
        correct: false,
      },
      { text: "Nobody could have predicted this, so it really isn't on our team.", correct: false },
      {
        text: "We didn't expect this, and to be fair, it wasn't even our decision.",
        correct: false,
      },
    ],
    explanation:
      "Acknowledge, redirect, reassert direction. 'We did everything we could' and 'nobody could have predicted this' are defenses; the strong reply moves straight to what is improving.",
    explanationEs:
      "Reconoce, redirige y reafirma el rumbo. 'We did everything we could' y 'nobody could have predicted this' son defensas; la respuesta sólida pasa directo a lo que se está mejorando.",
  },
  {
    id: 702,
    slot: 7,
    unit: 4,
    category: "tone",
    prompt:
      "A strategy set by headquarters is underperforming, and your region is being questioned. Which reply reframes without sounding defensive?",
    promptEs:
      "Una estrategia definida por el corporativo no está dando resultados y están cuestionando a tu región. ¿Qué respuesta replantea la situación sin sonar a la defensiva?",
    options: [
      {
        text: "The decision was made upstream. We're executing within it and have flagged our recommendations.",
        correct: true,
      },
      {
        text: "It wasn't our decision — headquarters made that call, not our team.",
        correct: false,
      },
      {
        text: "We just did exactly what headquarters told us to do, nothing more.",
        correct: false,
      },
      {
        text: "Don't look at us; we never agreed with that decision in the first place, and we said so at the time.",
        correct: false,
      },
    ],
    explanation:
      "State where the decision sat without blaming anyone, then show you are acting within it and contributing. The other replies push responsibility away.",
    explanationEs:
      "Di dónde se tomó la decisión sin culpar a nadie y muestra que actúas dentro de ella y aportas. Las otras respuestas solo se quitan la responsabilidad de encima.",
  },

  // ─── Slot 8 (Unit 4, tone) — reframing under challenge ───
  {
    id: 801,
    slot: 8,
    unit: 4,
    category: "tone",
    prompt: "A board member asks, 'Are you sure about these numbers?' Which reply is strongest?",
    promptEs:
      "Un miembro del consejo pregunta: 'Are you sure about these numbers?' ¿Qué respuesta es la más sólida?",
    options: [
      {
        text: "The data has been verified, validated, and reconciled across multiple sources.",
        correct: true,
      },
      { text: "Yes, I'm pretty sure. I think they should be right.", correct: false },
      {
        text: "Of course I'm sure. Why would I bring numbers to this meeting if I didn't trust them myself?",
        correct: false,
      },
      { text: "I hope so. The analytics team put them together for us.", correct: false },
    ],
    explanation:
      "Respond with methodology, not emotion. Hedging, irritation or passing the question to another team all weaken confidence in the figures.",
    explanationEs:
      "Responde con metodología, no con emoción. Dudar, irritarte o pasarle la pregunta a otro equipo debilita la confianza en las cifras.",
  },
  {
    id: 802,
    slot: 8,
    unit: 4,
    category: "tone",
    prompt: "Your VP says, 'This isn't good enough.' Which reply is strongest?",
    promptEs: "Tu vicepresidente dice: 'This isn't good enough.' ¿Qué respuesta es la más sólida?",
    options: [
      {
        text: "We recognize the gap. We have a plan to meet the standard by the agreed date.",
        correct: true,
      },
      {
        text: "With respect, the team has been working incredibly hard on this one for months, and it shows.",
        correct: false,
      },
      {
        text: "That's not fair. The targets were unrealistic from the very start.",
        correct: false,
      },
      { text: "I understand. We'll try harder and hopefully do better next time.", correct: false },
    ],
    explanation:
      "Accept the standard, then show the path to meeting it. Effort, objections and 'we'll try harder' don't tell leadership how the gap will close.",
    explanationEs:
      "Acepta el estándar y muestra el camino para cumplirlo. Hablar del esfuerzo, objetar o decir 'we'll try harder' no le dice al liderazgo cómo se va a cerrar la brecha.",
  },

  // ─── Slot 9 (Unit 5, structure) — label the story step ───
  {
    id: 901,
    slot: 9,
    unit: 5,
    category: "structure",
    prompt:
      "Which step of Context → Tension → Insight → Action → Outcome is this sentence? 'Since March, those delays have put two major client renewals at risk.'",
    promptEs:
      "¿Qué paso de Contexto → Tensión → Perspectiva → Acción → Resultado es esta oración? 'Since March, those delays have put two major client renewals at risk.'",
    options: [
      { text: "Tension", correct: true },
      { text: "Insight", correct: false },
      { text: "Action", correct: false },
      { text: "Outcome", correct: false },
    ],
    explanation:
      "It names what is going wrong and what is at stake, so it is the Tension. It reports a consequence; it doesn't yet interpret what it means, which is the Insight's job.",
    explanationEs:
      "Nombra lo que está fallando y lo que está en juego, así que es la Tensión (Tension). Reporta una consecuencia, pero todavía no interpreta lo que significa; eso le toca a la Perspectiva.",
  },
  {
    id: 902,
    slot: 9,
    unit: 5,
    category: "structure",
    prompt:
      "Which step of Context → Tension → Insight → Action → Outcome is this sentence? 'As a result, we expect churn to return to plan by the end of Q2.'",
    promptEs:
      "¿Qué paso de Contexto → Tensión → Perspectiva → Acción → Resultado es esta oración? 'As a result, we expect churn to return to plan by the end of Q2.'",
    options: [
      { text: "Outcome", correct: true },
      { text: "Action", correct: false },
      { text: "Insight", correct: false },
      { text: "Tension", correct: false },
    ],
    explanation:
      "'As a result, we expect…' projects what will happen and by when, so it is the Outcome. The Action is what you are doing; the Outcome is what that action will deliver.",
    explanationEs:
      "'As a result, we expect…' proyecta lo que va a pasar y para cuándo, así que es el Resultado (Outcome). La Acción es lo que estás haciendo; el Resultado es lo que esa acción va a lograr.",
  },

  // ─── Slot 10 (Unit 5, structure) — choose the Insight step ───
  {
    id: 1001,
    slot: 10,
    unit: 5,
    category: "structure",
    prompt:
      "Context: 'We entered Q3 with strong sales momentum.' Tension: 'Bookings slowed sharply in the final six weeks.' Which sentence is the strongest Insight step?",
    promptEs:
      "Contexto: 'We entered Q3 with strong sales momentum.' Tensión: 'Bookings slowed sharply in the final six weeks.' ¿Qué oración es el paso de Perspectiva (Insight) más sólido?",
    options: [
      {
        text: "This highlights a gap in how we turn market signals into forecasts.",
        correct: true,
      },
      { text: "We are now refining our forecasting approach.", correct: false },
      { text: "This will improve forecast accuracy in the next cycle.", correct: false },
      {
        text: "The quarter started out strong but then finished much more slowly than we had hoped.",
        correct: false,
      },
    ],
    explanation:
      "The Insight turns facts into meaning: it diagnoses the gap behind the slowdown. The other options are an Action, an Outcome and a restatement of what already happened.",
    explanationEs:
      "La Perspectiva convierte los hechos en significado: diagnostica la brecha detrás de la desaceleración. Las otras opciones son una Acción, un Resultado y una repetición de lo que ya pasó.",
  },
  {
    id: 1002,
    slot: 10,
    unit: 5,
    category: "structure",
    prompt:
      "Context: 'New clients currently take 30 days to onboard.' Tension: 'Competitors onboard in under a week, and we lost two deals over it.' Which sentence is the strongest Insight step?",
    promptEs:
      "Contexto: 'New clients currently take 30 days to onboard.' Tensión: 'Competitors onboard in under a week, and we lost two deals over it.' ¿Qué oración es el paso de Perspectiva (Insight) más sólido?",
    options: [
      { text: "What this means is that onboarding speed is now a sales problem.", correct: true },
      { text: "We are redesigning onboarding around a seven-day target.", correct: false },
      { text: "As a result, we expect to start winning those deals back by Q2.", correct: false },
      { text: "Onboarding takes about a month for each new client at the moment.", correct: false },
    ],
    explanation:
      "'What this means is…' reframes the facts: slow onboarding is no longer just an operations issue. The other options jump to Action or Outcome, or repeat the Context.",
    explanationEs:
      "'What this means is…' replantea los hechos: la lentitud en la incorporación ya no es solo un tema operativo. Las otras opciones saltan a la Acción o al Resultado, o repiten el Contexto.",
  },

  // ─── Slot 11 (Unit 6, structure) — missing beat in State → Issue → Action → Timeline ───
  {
    id: 1101,
    slot: 11,
    unit: 6,
    category: "structure",
    prompt:
      "Summarizing Q3 for leadership, a director says: 'Q3 performance was mixed. Two regions hit target, but the third underperformed due to execution gaps. We expect improvement in Q4.' Which beat of State → Issue → Action → Timeline is missing?",
    promptEs:
      "Al resumir el Q3 para el liderazgo, un director dice: 'Q3 performance was mixed. Two regions hit target, but the third underperformed due to execution gaps. We expect improvement in Q4.' ¿Qué paso de Estado → Problema → Acción → Plazo falta?",
    options: [
      { text: "Action", correct: true },
      { text: "State", correct: false },
      { text: "Issue", correct: false },
      { text: "Timeline", correct: false },
    ],
    explanation:
      "Nothing says what is being done about the execution gaps, so 'We expect improvement in Q4' sounds like hope. The Action — for example, restructuring the regional team — is what makes the timeline credible.",
    explanationEs:
      "Nada dice qué se está haciendo con las fallas de ejecución, así que 'We expect improvement in Q4' suena a esperanza. La Acción (Action), por ejemplo reestructurar el equipo regional, es lo que hace creíble el plazo.",
  },
  {
    id: 1102,
    slot: 11,
    unit: 6,
    category: "structure",
    prompt:
      "Asked how the plant is doing, a manager says: 'Operations are stable overall. We are reallocating resources and adjusting workflows. We expect performance to stabilize within 72 hours.' Which beat of State → Issue → Action → Timeline is missing?",
    promptEs:
      "Le preguntan cómo va la planta y un gerente dice: 'Operations are stable overall. We are reallocating resources and adjusting workflows. We expect performance to stabilize within 72 hours.' ¿Qué paso de Estado → Problema → Acción → Plazo falta?",
    options: [
      { text: "Issue", correct: true },
      { text: "State", correct: false },
      { text: "Action", correct: false },
      { text: "Timeline", correct: false },
    ],
    explanation:
      "The update describes a fix and a timeline but never names what isn't working. Without the Issue, the listener can't tell what the action is solving.",
    explanationEs:
      "La actualización describe una solución y un plazo, pero nunca nombra lo que no funciona. Sin el Problema (Issue), quien escucha no sabe qué resuelve la acción.",
  },

  // ─── Slot 12 (Unit 6, structure) — Acknowledge → Explain → Action → Prevention ───
  {
    id: 1201,
    slot: 12,
    unit: 6,
    category: "structure",
    prompt:
      "Your CFO asks, 'Are you confident in these projections?' Which reply follows Acknowledge → Explain → Action → Prevention?",
    promptEs:
      "Tu director de finanzas pregunta: 'Are you confident in these projections?' ¿Qué respuesta sigue el marco Reconocer → Explicar → Acción → Prevención?",
    options: [
      {
        text: "They rest on validated data from three sources, stress-tested against past variance, with contingencies ready.",
        correct: true,
      },
      {
        text: "Yes, I think so. The team worked really hard on them this quarter.",
        correct: false,
      },
      {
        text: "Projections are never perfect, so honestly, nobody in this room can really promise you anything about next year's numbers.",
        correct: false,
      },
      { text: "I'm confident. Why — do you see some kind of problem with them?", correct: false },
    ],
    explanation:
      "Three layers of confidence: the basis (validated data), what you verified (stress testing) and the safeguard (contingencies). The others hedge, dismiss the question or get defensive.",
    explanationEs:
      "Tres capas de confianza: la base (datos validados), lo que verificaste (pruebas de estrés) y la salvaguarda (planes de contingencia). Las demás dudan, descartan la pregunta o se ponen a la defensiva.",
  },
  {
    id: 1202,
    slot: 12,
    unit: 6,
    category: "structure",
    prompt:
      "A client asks, 'Why did we find this error before your team did?' Which reply follows Acknowledge → Explain → Action → Prevention?",
    promptEs:
      "Un cliente pregunta: 'Why did we find this error before your team did?' ¿Qué respuesta sigue el marco Reconocer → Explicar → Acción → Prevención?",
    options: [
      {
        text: "Fair point. Our review missed that file type. We've closed the gap, and every release now gets a second check.",
        correct: true,
      },
      {
        text: "You found it first because your team tests far more than ours does, which is honestly a good thing for everyone.",
        correct: false,
      },
      {
        text: "Sorry, these things happen sometimes. We'll try to be more careful.",
        correct: false,
      },
      {
        text: "That step belonged to QA, not my team. They should have caught it.",
        correct: false,
      },
    ],
    explanation:
      "It acknowledges the point, explains the gap honestly, states the fix and adds a safeguard against recurrence. The others deflect, stay vague or blame another team.",
    explanationEs:
      "Reconoce el señalamiento, explica la falla con honestidad, dice cuál fue la corrección y agrega una medida para que no se repita. Las demás desvían la pregunta, se quedan en lo vago o culpan a otro equipo.",
  },

  // ─── Slot 13 (Unit 7, phrasing) — holding the floor ───
  {
    id: 1301,
    slot: 13,
    unit: 7,
    category: "phrasing",
    prompt:
      "A colleague talks over you halfway through your point. Which line reclaims the floor best?",
    promptEs:
      "Un colega te interrumpe a la mitad de tu argumento. ¿Qué frase te devuelve la palabra de la mejor manera?",
    options: [
      {
        text: "Let me finish this point — it's relevant to the decision we need to make.",
        correct: true,
      },
      {
        text: "Sorry, sorry, go ahead, please. It wasn't really that important anyway, it can wait.",
        correct: false,
      },
      { text: "Um… anyway… as I was trying to say before…", correct: false },
      { text: "Can I please just finish? You keep interrupting me.", correct: false },
    ],
    explanation:
      "Reclaim the floor by linking your point to the outcome. Giving way surrenders influence, trailing off loses the room, and complaining creates friction.",
    explanationEs:
      "Recupera la palabra conectando tu argumento con el resultado. Ceder te quita influencia, titubear hace que pierdas a la sala y quejarte genera fricción.",
  },
  {
    id: 1302,
    slot: 13,
    unit: 7,
    category: "phrasing",
    prompt:
      "The meeting is about to move to the next agenda item, and you have a point to add. Which line is strongest?",
    promptEs:
      "La reunión está por pasar al siguiente punto de la agenda y tienes algo que agregar. ¿Qué frase es la más sólida?",
    options: [
      { text: "I'd like to add a point before we move on.", correct: true },
      { text: "Sorry, can I say something? If that's okay?", correct: false },
      { text: "Sorry to bother everyone, I know we're short on time, but maybe…", correct: false },
      { text: "Wait, hold on. Hold on.", correct: false },
    ],
    explanation:
      "Don't apologize for contributing. State your intent, then deliver. Apologies and 'hold on' ask for permission instead of taking the floor.",
    explanationEs:
      "No te disculpes por aportar. Di tu intención y luego cumple. Las disculpas y el 'hold on' piden permiso en lugar de tomar la palabra.",
  },

  // ─── Slot 14 (Unit 7, tone) — diplomatic disagreement ───
  {
    id: 1401,
    slot: 14,
    unit: 7,
    category: "tone",
    prompt:
      "A peer's proposed strategy assumes demand will hold steady, and your data says otherwise. Which response disagrees without sounding defensive?",
    promptEs:
      "La estrategia que propone un colega supone que la demanda se mantendrá estable, y tus datos dicen otra cosa. ¿Qué respuesta expresa desacuerdo sin sonar a la defensiva?",
    options: [
      {
        text: "There's sound logic there. My concern is the demand assumption, so let's stress-test both scenarios.",
        correct: true,
      },
      {
        text: "I don't think that's a good idea at all. The demand numbers just don't support it, as far as I can see.",
        correct: false,
      },
      {
        text: "With respect, that plan completely ignores what the data is telling us.",
        correct: false,
      },
      { text: "Sure, sounds good to me. Let's go with your plan.", correct: false },
    ],
    explanation:
      "Acknowledge their logic before challenging one specific assumption, then redirect to a better path. A flat 'no' or an attack hardens positions, and silent agreement leads to a bad decision.",
    explanationEs:
      "Reconoce su lógica antes de cuestionar un supuesto concreto y luego redirige hacia un mejor camino. Un 'no' seco o un ataque endurecen las posturas, y aceptar en silencio lleva a una mala decisión.",
  },
  {
    id: 1402,
    slot: 14,
    unit: 7,
    category: "tone",
    prompt:
      "Leadership proposes cutting your team's budget by 20%. Which response disagrees without sounding defensive?",
    promptEs:
      "El liderazgo propone recortar 20% del presupuesto de tu equipo. ¿Qué respuesta expresa desacuerdo sin sonar a la defensiva?",
    options: [
      {
        text: "I understand the need to manage costs. This cut puts Q4 commitments at risk, so let's look at lower-impact areas.",
        correct: true,
      },
      {
        text: "That's not fair at all. We need all of that money just to do our jobs properly, and honestly, everyone here knows it.",
        correct: false,
      },
      { text: "Cut someone else's budget instead. Ours is already too thin.", correct: false },
      { text: "Fine, whatever. We'll find a way to make it work somehow.", correct: false },
    ],
    explanation:
      "Acknowledge their goal, connect the cut to a business consequence they care about, then offer an alternative. Feelings, deflection and resignation leave you no influence.",
    explanationEs:
      "Reconoce su objetivo, conecta el recorte con una consecuencia de negocio que les importa y ofrece una alternativa. Los sentimientos, la evasión y la resignación te dejan sin influencia.",
  },

  // ─── Slot 15 (Unit 8, structure) — Observation → Impact → Expectation ───
  {
    id: 1501,
    slot: 15,
    unit: 8,
    category: "structure",
    prompt:
      "A team member's reports have started containing errors. Which feedback follows Observation → Impact → Expectation?",
    promptEs:
      "Los reportes de una persona de tu equipo empezaron a tener errores. ¿Qué retroalimentación sigue el marco Observación → Impacto → Expectativa?",
    options: [
      {
        text: "Two of your last three reports had errors. That meant rework and client questions. Let's add a review checkpoint.",
        correct: true,
      },
      { text: "Your work hasn't been great lately. I need you to step it up.", correct: false },
      {
        text: "I'm disappointed. You used to be one of the most reliable people on this team.",
        correct: false,
      },
      {
        text: "There have been some errors in your recent reports. Just try to be a little more careful from now on, okay? Thanks.",
        correct: false,
      },
    ],
    explanation:
      "It names the pattern specifically, states the consequence and asks for a process fix. The others are vague, personal, or skip the impact and give a vague ask.",
    explanationEs:
      "Nombra el patrón con precisión, dice la consecuencia y pide un ajuste de proceso. Las demás son vagas, personales o se saltan el impacto y piden algo vago.",
  },
  {
    id: 1502,
    slot: 15,
    unit: 8,
    category: "structure",
    prompt:
      "A direct report stays silent in leadership meetings, even on topics in their area. Which feedback follows Observation → Impact → Expectation?",
    promptEs:
      "Una persona de tu equipo se queda callada en las reuniones de liderazgo, incluso en temas de su área. ¿Qué retroalimentación sigue el marco Observación → Impacto → Expectativa?",
    options: [
      {
        text: "In the last three meetings, you didn't weigh in on your area. Decisions got made without you. Bring one recommendation next time.",
        correct: true,
      },
      {
        text: "You really need to speak up a lot more in our leadership meetings. It's important for your career, and people notice when you don't.",
        correct: false,
      },
      { text: "You're too quiet, and people think you're not engaged.", correct: false },
      { text: "Just try to be more confident when you're in those meetings.", correct: false },
    ],
    explanation:
      "A specific observation, a real consequence and one achievable action. 'Speak up more' and 'be more confident' give the person nothing concrete to do.",
    explanationEs:
      "Una observación concreta, una consecuencia real y una acción alcanzable. 'Speak up more' y 'be more confident' no le dan a la persona nada concreto que hacer.",
  },

  // ─── Slot 16 (Unit 8, tone) — receiving feedback with poise ───
  {
    id: 1601,
    slot: 16,
    unit: 8,
    category: "tone",
    prompt:
      "A senior colleague gives you feedback you believe is wrong. Which response shows executive poise?",
    promptEs:
      "Un colega de mayor nivel te da una retroalimentación que crees que está equivocada. ¿Qué respuesta muestra aplomo ejecutivo?",
    options: [
      {
        text: "I see this differently, but I want to understand your perspective first.",
        correct: true,
      },
      {
        text: "I disagree. That's honestly not what happened at all, and I think you know that.",
        correct: false,
      },
      { text: "But I had a good reason for doing it that way.", correct: false },
      { text: "Okay, if you say so. I'll keep it in mind.", correct: false },
    ],
    explanation:
      "Lead with listening, not rebuttal. You can still disagree, but hearing the full picture first shows you are processing, not defending.",
    explanationEs:
      "Empieza por escuchar, no por rebatir. Puedes seguir en desacuerdo, pero escuchar el panorama completo primero demuestra que estás procesando, no defendiéndote.",
  },
  {
    id: 1602,
    slot: 16,
    unit: 8,
    category: "tone",
    prompt:
      "Your director flags a weakness you've known about for months but haven't fixed. Which response shows executive poise?",
    promptEs:
      "Tu director señala una debilidad que conoces desde hace meses pero no has corregido. ¿Qué respuesta muestra aplomo ejecutivo?",
    options: [
      {
        text: "You're right to flag it. I've been tracking it, but I haven't made enough progress.",
        correct: true,
      },
      { text: "I already know that, thanks. It's on my list.", correct: false },
      {
        text: "It's not my fault. I've been stretched really thin for months with everything else on my plate.",
        correct: false,
      },
      { text: "Sure. Is there anything else you want to tell me?", correct: false },
    ],
    explanation:
      "Acknowledge the gap honestly. Admitting you knew but haven't acted is harder than 'I already know that' — and far more credible.",
    explanationEs:
      "Reconoce la brecha con honestidad. Admitir que lo sabías pero no actuaste es más difícil que decir 'I already know that', y mucho más creíble.",
  },

  // ─── Slot 17 (Unit 9, phrasing) — anchoring and positioning ───
  {
    id: 1701,
    slot: 17,
    unit: 9,
    category: "phrasing",
    prompt: "A client asks, 'Can you give us a discount?' Which reply holds your position best?",
    promptEs:
      "Un cliente pregunta: 'Can you give us a discount?' ¿Qué respuesta sostiene mejor tu posición?",
    options: [
      {
        text: "The pricing reflects the commitment involved. What I can do is adjust the scope or phasing.",
        correct: true,
      },
      { text: "Sure, we can probably knock off around 10% for you.", correct: false },
      {
        text: "We really want to work with you, so I'm sure we can probably do something on the price if you need it.",
        correct: false,
      },
      { text: "No discounts. That's our best offer — take it or leave it.", correct: false },
    ],
    explanation:
      "Hold the value and move the structure, not the price. Conceding at once or sounding eager weakens your anchor, and an ultimatum shuts the negotiation down.",
    explanationEs:
      "Sostén el valor y mueve la estructura, no el precio. Ceder de inmediato o sonar ansioso debilita tu ancla, y un ultimátum cierra la negociación.",
  },
  {
    id: 1702,
    slot: 17,
    unit: 9,
    category: "phrasing",
    prompt:
      "You need to learn a prospect's budget before you propose a price. Which question positions you best?",
    promptEs:
      "Necesitas conocer el presupuesto de un prospecto antes de proponer un precio. ¿Qué pregunta te posiciona mejor?",
    options: [
      {
        text: "To scope this appropriately, what investment range are you working within?",
        correct: true,
      },
      { text: "So, um, what's your budget for this?", correct: false },
      { text: "How much money do you have to spend on this?", correct: false },
      {
        text: "We can probably be flexible on our side. What could you pay for something like this?",
        correct: false,
      },
    ],
    explanation:
      "Give the question a reason ('to scope this appropriately') and use executive language ('investment range'). The other versions sound casual or reveal flexibility too early.",
    explanationEs:
      "Dale una razón a la pregunta ('to scope this appropriately') y usa lenguaje ejecutivo ('investment range'). Las otras versiones suenan informales o revelan flexibilidad demasiado pronto.",
  },

  // ─── Slot 18 (Unit 9, tone) — the diplomatic 'no' ───
  {
    id: 1801,
    slot: 18,
    unit: 9,
    category: "tone",
    prompt:
      "Your boss asks your team to take on a new project at current staffing. Which 'no' is strongest?",
    promptEs:
      "Tu jefe le pide a tu equipo que asuma un proyecto nuevo con el personal actual. ¿Qué 'no' es el más sólido?",
    options: [
      {
        text: "Taking this on now would put existing commitments at risk. I'd recommend adjusting the timeline.",
        correct: true,
      },
      { text: "We don't have the resources for that right now.", correct: false },
      { text: "Sorry, my team is just way too busy at the moment.", correct: false },
      {
        text: "I guess we could try to squeeze it in somehow, but honestly, I can't promise anything at this point.",
        correct: false,
      },
    ],
    explanation:
      "Name the constraint in business terms, then offer an alternative. 'We don't have the resources' and 'too busy' leave the 'no' hanging, and a half-yes sets you up to fail.",
    explanationEs:
      "Nombra la restricción en términos de negocio y ofrece una alternativa. 'We don't have the resources' y 'too busy' dejan el 'no' en el aire, y un medio sí te prepara para fallar.",
  },
  {
    id: 1802,
    slot: 18,
    unit: 9,
    category: "tone",
    prompt: "A partner proposes a delivery date you know is unsafe. Which 'no' is strongest?",
    promptEs:
      "Un socio propone una fecha de entrega que sabes que es riesgosa. ¿Qué 'no' es el más sólido?",
    options: [
      {
        text: "I want to be direct: that date creates risk. Here's a revised timeline that still meets the objective.",
        correct: true,
      },
      { text: "I can't agree to that timeline. It's not going to happen.", correct: false },
      {
        text: "That's impossible. Nobody could deliver that fast, and I'm honestly surprised you would even propose that date.",
        correct: false,
      },
      { text: "Maybe? It's very tight, but let's see what happens.", correct: false },
    ],
    explanation:
      "Be direct about the risk, then redirect with a path forward. A flat refusal or 'impossible' shuts the conversation down, and 'maybe' invites pressure.",
    explanationEs:
      "Sé directo sobre el riesgo y luego redirige con un camino a seguir. Una negativa seca o un 'impossible' cierran la conversación, y un 'maybe' invita a que te presionen.",
  },

  // ─── Slot 19 (Unit 10, phrasing) — personal brand ───
  {
    id: 1901,
    slot: 19,
    unit: 10,
    category: "phrasing",
    prompt:
      "Introducing yourself at a leadership offsite, you describe your team. Which version is the most precise?",
    promptEs:
      "Al presentarte en una reunión de liderazgo fuera de la oficina, describes a tu equipo. ¿Qué versión es la más precisa?",
    options: [
      {
        text: "I oversee a cross-functional team of 15 focused on client delivery.",
        correct: true,
      },
      {
        text: "I'm sort of the person in charge of a team over on the delivery side of things.",
        correct: false,
      },
      { text: "I'm basically the boss of a pretty big team.", correct: false },
      { text: "I manage some people who do client stuff.", correct: false },
    ],
    explanation:
      "A precise verb ('oversee'), a size (15) and a focus (client delivery) make the description credible. 'Sort of', 'basically' and 'stuff' make it forgettable.",
    explanationEs:
      "Un verbo preciso ('oversee'), un tamaño (15) y un enfoque (client delivery) hacen creíble la descripción. 'Sort of', 'basically' y 'stuff' la vuelven olvidable.",
  },
  {
    id: 1902,
    slot: 19,
    unit: 10,
    category: "phrasing",
    prompt: "A new CEO asks what your role is. Which answer is the most precise?",
    promptEs:
      "Un nuevo director general te pregunta cuál es tu rol. ¿Qué respuesta es la más precisa?",
    options: [
      { text: "My mandate is to deliver operational consistency.", correct: true },
      { text: "My job is to make sure things run smoothly.", correct: false },
      { text: "I handle problems whenever they come up.", correct: false },
      { text: "I try to help keep everything working okay around here.", correct: false },
    ],
    explanation:
      "'Mandate' and 'deliver operational consistency' state your role as an outcome you own. 'Run smoothly', 'handle problems' and 'try to help' describe activity, not accountability.",
    explanationEs:
      "'Mandate' y 'deliver operational consistency' presentan tu rol como un resultado del que eres responsable. 'Run smoothly', 'handle problems' y 'try to help' describen actividad, no responsabilidad.",
  },

  // ─── Slot 20 (Unit 10, structure) — choose the framework ───
  {
    id: 2001,
    slot: 20,
    unit: 10,
    category: "structure",
    prompt:
      "Your team's error damaged another department's deliverable, and you need to repair the relationship. Which framework fits?",
    promptEs:
      "Un error de tu equipo afectó un entregable de otro departamento y necesitas reparar la relación. ¿Qué marco encaja?",
    options: [
      { text: "Acknowledge → Own → Action → Commitment", correct: true },
      { text: "Problem → Impact → Solution → Recommendation", correct: false },
      { text: "State → Issue → Action → Timeline", correct: false },
      { text: "Summary → Confirmation → Next Step → Timeline", correct: false },
    ],
    explanation:
      "Repair needs ownership: name the damage, own it, describe the fix and commit to follow-through. The others are built for proposals, status updates and closing a negotiation.",
    explanationEs:
      "Reparar exige asumir la responsabilidad: nombra el daño, hazte cargo, describe la corrección y comprométete a dar seguimiento. Los otros marcos son para propuestas, actualizaciones de estado y cierres de negociación.",
  },
  {
    id: 2002,
    slot: 20,
    unit: 10,
    category: "structure",
    prompt:
      "You need to build the case for a change leadership hasn't agreed to yet. Which framework fits?",
    promptEs:
      "Necesitas argumentar a favor de un cambio que el liderazgo todavía no ha aprobado. ¿Qué marco encaja?",
    options: [
      { text: "Problem → Impact → Solution → Recommendation", correct: true },
      { text: "Observation → Impact → Expectation", correct: false },
      { text: "Acknowledge → Own → Action → Commitment", correct: false },
      { text: "Summary → Confirmation → Next Step → Timeline", correct: false },
    ],
    explanation:
      "Building a case moves from what's broken to what it costs, what you propose and your clear stance. Summary → Confirmation comes later, once there is agreement to lock in.",
    explanationEs:
      "Argumentar un caso va de lo que no funciona a lo que cuesta, lo que propones y tu postura clara. Resumen → Confirmación viene después, cuando ya hay un acuerdo que asegurar.",
  },
];
