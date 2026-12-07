import messages from "../data/messages.json";

// t("key") or t("group.key") for nested text, with {name} placeholders filled from params.
export function useT(ns) {
  return (key, params = {}) => {
    let s = key.split(".").reduce((o, k) => o?.[k], messages[ns]) ?? key;
    for (const [k, v] of Object.entries(params)) s = s.replace(`{${k}}`, v);
    return s;
  };
}

// Splits text with tags like "a <em>b</em> c" into a tree:
// ["a ", { tag: "em", children: ["b"] }, " c"]. Rendered by components/Rich.svelte.
export function parseRich(text) {
  const root = { children: [] };
  const stack = [root];
  for (const part of text.split(/(<\/?\w+>)/)) {
    if (!part) continue;
    const open = part.match(/^<(\w+)>$/);
    const close = part.match(/^<\/(\w+)>$/);
    if (open) {
      const node = { tag: open[1], children: [] };
      stack.at(-1).children.push(node);
      stack.push(node);
    } else if (close) {
      if (stack.length > 1) stack.pop();
    } else {
      stack.at(-1).children.push(part);
    }
  }
  return root.children;
}
