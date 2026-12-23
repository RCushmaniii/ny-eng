/**
 * Two gaps Markdown leaves in every article: a checklist item is a checkbox with no name, and a
 * wide table that scrolls sideways on a phone cannot be reached from a keyboard. This names the
 * checkbox after its own text and lets the table take focus.
 */
const textOf = (node) =>
  node.type === "text" ? node.value : (node.children ?? []).map(textOf).join("");

export default function rehypeAccessible() {
  const walk = (node, item) => {
    if (node.tagName === "li") item = node;
    if (node.tagName === "table") node.properties = { ...node.properties, tabIndex: 0 };
    if (node.tagName === "input" && node.properties?.type === "checkbox" && item)
      node.properties.ariaLabel = textOf(item).replace(/\s+/g, " ").trim();
    for (const child of node.children ?? []) walk(child, item);
  };
  return (tree) => walk(tree, null);
}
