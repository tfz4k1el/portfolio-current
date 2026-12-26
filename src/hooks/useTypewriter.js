import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../lib/intro";

// Types `text` out while `active`, and backspaces it away when not.
// Returns [visibleText, isTyping].
export function useTyped(text, active, { typeMs = 26, eraseMs = 9 } = {}) {
  const [count, setCount] = useState(0);
  const target = active ? text.length : 0;

  useEffect(() => {
    if (count === target) return;
    if (prefersReducedMotion()) {
      setCount(target);
      return;
    }
    const typing = count < target;
    const timer = setTimeout(
      () => setCount((c) => (typing ? Math.min(c + 1, target) : Math.max(c - 1, target))),
      typing ? typeMs : eraseMs
    );
    return () => clearTimeout(timer);
  }, [count, target, typeMs, eraseMs]);

  return [text.slice(0, Math.min(count, text.length)), count !== target];
}

// Cycles through `words`: every `holdMs` it backspaces the current one and types the next.
// Nothing moves until `enabled`. With `startFull` the first word is already on screen
// instead of being typed in. Returns [visibleText, isTyping].
export function useSwapTyper(
  words,
  { enabled = true, startFull = false, holdMs = 12000, typeMs = 95, eraseMs = 55 } = {}
) {
  const [text, setText] = useState(startFull ? words[0] : "");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let index = 0;
    let current = startFull ? words[0] : "";
    let timer;
    const reduced = prefersReducedMotion();

    const type = () => {
      const word = words[index];
      if (reduced) current = word;
      else current = word.slice(0, current.length + 1);
      setText(current);
      setIsTyping(current !== word);
      timer = setTimeout(current === word ? erase : type, current === word ? holdMs : typeMs);
    };

    const erase = () => {
      if (reduced) current = "";
      else current = current.slice(0, -1);
      setText(current);
      setIsTyping(!reduced);
      if (current === "") {
        index = (index + 1) % words.length;
        timer = setTimeout(type, reduced ? 0 : 260);
      } else {
        timer = setTimeout(erase, eraseMs);
      }
    };

    timer = startFull ? setTimeout(erase, holdMs) : setTimeout(type, 350);
    return () => clearTimeout(timer);
  }, [enabled]);

  return [text, isTyping];
}
