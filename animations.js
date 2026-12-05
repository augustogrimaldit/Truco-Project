/* animations.js
   Presentation-only enhancements for the consolidated Truco game.
   Does not modify cards, rules, turns, scores, or multiplayer state.
*/
(() => {
  "use strict";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const style = document.createElement("style");
  style.textContent = `
    button:not(.card) {
      transition:
        background-color 160ms ease,
        box-shadow 160ms ease,
        transform 160ms ease;
    }

    button:not(.card):hover:enabled {
      box-shadow: 0 3px 8px #0002;
    }

    button:not(.card):active:enabled {
      transform: translateY(1px);
    }

    .card {
      transition:
        transform 180ms ease,
        box-shadow 180ms ease,
        opacity 220ms ease;
    }

    .card.used {
      transition: opacity 220ms ease;
    }

    .bidpanel {
      animation: none;
    }

    .status,
    .badge {
      transition:
        background-color 200ms ease,
        color 200ms ease;
    }

    .motion-clone {
      position: fixed !important;
      margin: 0 !important;
      pointer-events: none !important;
      z-index: 1000 !important;
      transform-origin: top left !important;
      transition: none !important;
      animation: none !important;
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }
    }
  `;
  document.head.appendChild(style);

  const root = document.getElementById("root");
  if (!root) return;

  const activeAnimations = new Set();
  const activeClones = new Set();
  let previous = null;
  let scheduled = false;

  function animate(element, frames, options = {}) {
    if (
      !element ||
      reducedMotion.matches ||
      typeof element.animate !== "function"
    ) {
      return null;
    }

    const animation = element.animate(frames, {
      duration: 280,
      easing: "cubic-bezier(.2,.75,.25,1)",
      ...options
    });

    activeAnimations.add(animation);

    const remove = () => activeAnimations.delete(animation);
    animation.addEventListener("finish", remove, {once: true});
    animation.addEventListener("cancel", remove, {once: true});

    return animation;
  }

  function snapshot(element) {
    if (!element) return null;

    const rect = element.getBoundingClientRect();

    return {
      element,
      clone: element.cloneNode(true),
      rect: {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
      },
      text: element.textContent.trim()
    };
  }

  function cardKey(element) {
    return element.getAttribute("aria-label") ||
      element.getAttribute("title") ||
      "";
  }

  function cardMap(selector) {
    const result = new Map();

    root.querySelectorAll(selector).forEach(element => {
      const key = cardKey(element);
      if (key) result.set(key, snapshot(element));
    });

    return result;
  }

  function capture() {
    const hand = root.querySelector(".felt > .cards:last-of-type");
    const handCards = new Map();

    if (hand) {
      hand.querySelectorAll(".card").forEach(element => {
        const key = cardKey(element);
        if (key) handCards.set(key, snapshot(element));
      });
    }

    return {
      hand: handCards,
      center: cardMap(".stage .pair .card"),
      history: cardMap(".historyitem .card"),
      bid: snapshot(root.querySelector(".bidpanel")),
      toast: snapshot(root.querySelector(".toast")),
      status: snapshot(root.querySelector(".stage .status")),
      scores: Array.from(
        root.querySelectorAll(".score strong")
      ).map(snapshot),
      recap: root.querySelector(".recapgrid"),
      handNumber: root.querySelector(".handinfo > strong")
        ?.textContent || ""
    };
  }

  function makeClone(source) {
    const clone = source.clone.cloneNode(true);

    clone.classList.add("motion-clone");
    clone.setAttribute("aria-hidden", "true");
    clone.removeAttribute("id");

    clone.querySelectorAll("[id]").forEach(element => {
      element.removeAttribute("id");
    });

    clone.querySelectorAll("button, input, select, a").forEach(element => {
      element.setAttribute("tabindex", "-1");
    });

    Object.assign(clone.style, {
      left: source.rect.left + "px",
      top: source.rect.top + "px",
      width: source.rect.width + "px",
      height: source.rect.height + "px"
    });

    document.body.appendChild(clone);
    activeClones.add(clone);

    return clone;
  }

  function removeClone(clone) {
    clone.remove();
    activeClones.delete(clone);
  }

  function moveCard(source, destination, duration = 320) {
    if (
      reducedMotion.matches ||
      !source ||
      !destination ||
      !source.rect.width ||
      !source.rect.height
    ) {
      return;
    }

    const clone = makeClone(source);
    const dx = destination.rect.left - source.rect.left;
    const dy = destination.rect.top - source.rect.top;
    const sx = destination.rect.width / source.rect.width;
    const sy = destination.rect.height / source.rect.height;

    const flight = animate(clone, [
      {
        transform: "translate(0, 0) scale(1)",
        opacity: 1
      },
      {
        transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
        opacity
