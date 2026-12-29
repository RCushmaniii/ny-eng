// Only facts available to the learner belong here. No exemplars or grading keys.
export const delivery = {
  id: "delivery",
  version: 1,
  learner: "Delivery coordinator",
  partner: "Ben, account manager",
  goal: "Help Ben decide what to tell the customer today and agree on a next step.",
  facts: [
    "The customer wants 100 units by Friday.",
    "You can guarantee 60 by Friday and 40 on Monday, or all 100 on Monday.",
  ],
  constraints: ["No expedited option has been approved."],
  unresolved: ["Minimum acceptable quantity", "Customer approval"],
  question: "The customer needs all 100 by Friday. Can I tell them we’ll deliver?",
};
export const estimate = {
  id: "estimate",
  version: 1,
  learner: "Analyst",
  partner: "Director",
  goal: "Help the director prepare for a presentation in an hour and agree on a next step.",
  facts: ["A preliminary range is available today. A verified figure will be available Thursday."],
  constraints: ["No final figure is available today."],
  unresolved: ["The amount"],
  question: "What number can I put on the slide?",
};

export function followUp({ unsupported, minimum }) {
  if (unsupported) return "Before I call them, how many are actually confirmed for Friday?";
  if (minimum) return "I’ll need to check. What can I offer them in the meantime?";
  return "If we say Monday, we could lose the account. What can I promise them today?";
}

export function evidence(scene, history, { assistance = "unknown", stage = "partial" } = {}) {
  const meeting = !scene.id && scene.situation;
  const task = meeting
    ? {
        id: "meeting",
        version: 1,
        learner: "Colleague",
        partner: "Ben, coworker",
        goal: "Explain the conflict and suggest another time.",
        facts: [scene.situation],
        constraints: ["The proposed time conflicts with the appointment."],
        unresolved: ["Mutually acceptable time"],
        question: scene.question,
      }
    : scene;
  const required = task.id === "delivery" ? delivery : task.id === "estimate" ? estimate : null;
  if (
    required &&
    Object.keys(required).some((k) => JSON.stringify(task[k]) !== JSON.stringify(required[k]))
  )
    return;
  if (!required && !meeting) return;
  if (
    !task.question?.trim() ||
    !history.length ||
    !["partial", "complete"].includes(stage) ||
    !["unknown", "independent", "assisted"].includes(assistance)
  )
    return;
  const call = [{ role: "assistant", content: task.question }];
  for (const [i, t] of history.entries()) {
    if (
      t.role !== (i % 2 ? "assistant" : "user") ||
      !t.content?.trim() ||
      t.content.length > 800 ||
      t.disputed ||
      (t.source === "edited" && assistance === "independent") ||
      t.truncated ||
      t.content === task.question
    )
      return;
    if (t.role === "assistant") {
      if (
        required &&
        ![followUp({ unsupported: true }), followUp({ minimum: true }), followUp({})].includes(
          t.content,
        )
      )
        return;
      call.push({ role: t.role, content: t.content });
    } else {
      call.push({ role: t.role, content: t.content, source: t.source ?? "unknown" });
    }
  }
  if (required && history.length !== (task.id === "delivery" && stage === "complete" ? 3 : 1))
    return;
  return { scenario: required ?? task, call, assistance, stage };
}
