/* visual-i18n.js
   Load after the original game script.
   No image downloads or additional libraries required.
*/
(() => {
  "use strict";

  const SUPPORTED = ["es", "en"];

  function initialLanguage() {
    try {
      const saved = localStorage.getItem("truco-language");
      if (SUPPORTED.includes(saved)) return saved;
    } catch (_) {}

    return (navigator.language || "en")
      .toLowerCase()
      .startsWith("es") ? "es" : "en";
  }

  let language = initialLanguage();

  const words = {
    "Truco entre amigos": "Truco with friends",
    "Argentino · 1 contra 1 · 30 puntos · sin flor":
      "Argentinian · 1 vs. 1 · 30 points · no flor",
    "Cómo jugar": "How to play",
    "Cerrar guía": "Close guide",
    "Bot": "Bot",
    "Fácil": "Easy",
    "Medio": "Medium",
    "Difícil": "Hard",
    "Nueva partida contra bot": "New bot game",
    "Crear sala": "Create room",
    "Código de sala": "Room code",
    "Entrar": "Join",
    "Recuperar sala": "Recover room",
    "Bots disponibles. Configurá Supabase para habilitar salas privadas.":
      "Bots are available. Configure Supabase to enable private rooms.",
    "Crear o iniciar una partida nueva abandona la vista actual. Las salas no se borran automáticamente.":
      "Starting or creating a new game leaves the current view. Rooms are not deleted automatically.",
    "Sala: ": "Room: ",
    " · Sos ": " · You are ",
    " · Compartí este código con tu amigo.":
      " · Share this code with your friend.",
    "Esperando al segundo jugador…": "Waiting for the second player…",
    "¡Ganaste la partida!": "You won the game!",
    "El rival ganó la partida.": "Your opponent won the game.",
    "Ganaste la mano.": "You won the hand.",
    "El rival ganó la mano.": "Your opponent won the hand.",
    "Te toca responder.": "Your response.",
    "Esperando respuesta del rival.": "Waiting for your opponent’s response.",
    "Tu turno: jugá una carta o cantá.": "Your turn: play a card or make a bid.",
    "Turno del rival.": "Your opponent’s turn.",
    " Canto pendiente: ": " Pending bid: ",
    "Sos mano": "You lead",
    "Rival es mano": "Opponent leads",
    "Tus cartas jugadas": "Your played cards",
    "Cartas jugadas del rival": "Opponent’s played cards",
    "Bazas: ": "Tricks: ",
    "ninguna": "none",
    "Quiero": "Accept",
    "No quiero": "Decline",
    "Ir al mazo": "Fold",
    "Siguiente mano": "Next hand",
    "El creador puede iniciar la siguiente mano.":
      "The room creator can start the next hand.",
    "Para otra partida, usá Nueva partida contra bot o creá otra sala.":
      "For another game, start a new bot game or create another room.",
    "Lo que se cantó": "Game history",
    "Ejecutar pruebas básicas": "Run basic tests",
    "Carta oculta": "Hidden card",
    "Prototipo casual. No incluye ranking, apuestas, cuentas visibles ni protección contra trampas. Necesita internet para cargar las bibliotecas y para el multijugador.":
      "Casual prototype. No rankings, money wagering, visible accounts, or anti-cheat protection. Internet is needed to load the libraries and use multiplayer.",
    "Multijugador no configurado. Podés jugar contra bots.":
      "Multiplayer is not configured. You can play against bots.",
    "La mano todavía no terminó.": "The hand has not finished yet.",
    "La mano ya terminó.": "The hand has already finished.",
    "No se puede cantar envido ahora.": "You cannot bid envido now.",
    "Esperá la respuesta.": "Wait for the response.",
    "Canto de envido inválido.": "Invalid envido bid.",
    "No te corresponde responder.": "It is not your turn to respond.",
    "No se puede subir el truco.": "You cannot raise truco now.",
    "No se puede cantar truco ahora.": "You cannot bid truco now.",
    "Esperá tu turno.": "Wait for your turn.",
    "Acción desconocida.": "Unknown action.",
    "Carta inválida.": "Invalid card.",
    "Esperá a que entre tu amigo.": "Wait for your friend to join.",
    "El creador inicia la siguiente mano.":
      "The creator starts the next hand.",
    "No se recibió el estado de la sala.": "No room state was received.",
    "No se pudo crear la sala.": "Could not create the room.",
    "Ingresá un código de seis caracteres.":
      "Enter a six-character room code.",
    "No se encontró la sala.": "Room not found.",
    "No hay una sala guardada en este navegador.":
      "There is no saved room in this browser.",
    "15 pruebas básicas aprobadas.": "15 basic tests passed.",
    "Iniciá una sesión anónima primero.": "Start an anonymous session first.",
    "Estado inicial inválido.": "Invalid initial state.",
    "Demasiadas salas recientes. Esperá antes de crear otra.":
      "Too many recent rooms. Wait before creating another.",
    "No se encontró esa sala.": "That room was not found.",
    "La sala ya está completa.": "The room is already full.",
    "Sesión no disponible.": "Session unavailable.",
    "Estado inválido.": "Invalid state.",
    "No tenés acceso a esa sala.": "You do not have access to that room.",
    "Esperá al segundo jugador.": "Wait for the second player.",
    "La sala cambió. Se actualizó la pantalla; intentá de nuevo.":
      "The room changed. The screen has been refreshed; try again."
  };

  const suitEnglish = {
    espada: "swords",
    basto: "clubs",
    oro: "coins",
    copa: "cups"
  };

  function player(p) {
    return language === "es"
      ? `Jugador ${Number(p) + 1}`
      : `Player ${Number(p) + 1}`;
  }

  function suitName(suit) {
    return language === "es" ? suit : suitEnglish[suit] || suit;
  }

  function displayCard(number, suit) {
    return language === "es"
      ? `${number} de ${suit}`
      : `${number} of ${suitName(suit)}`;
  }

  function translate(text) {
    if (language === "es") return text;
    if (Object.prototype.hasOwnProperty.call(words, text)) return words[text];

    let m;

    if ((m = text.match(/^Jugador ([12])$/))) {
      return `Player ${m[1]}`;
    }

    if ((m = text.match(/^(\d+) de (espada|basto|oro|copa)$/))) {
      return displayCard(m[1], m[2]);
    }

    if ((m = text.match(/^Vos (\d+) — (\d+) Rival$/))) {
      return `You ${m[1]} — ${m[2]} Opponent`;
    }

    if ((m = text.match(/^Mano (\d+) · (Sos mano|Rival es mano)$/))) {
      return `Hand ${m[1]} · ${m[2] === "Sos mano" ? "You lead" : "Opponent leads"}`;
    }

    if ((m = text.match(/^Tus tantos de envido: (\d+)\.$/))) {
      return `Your envido score: ${m[1]}.`;
    }

    if ((m = text.match(/^ · Valor de la mano: (\d+)$/))) {
      return ` · Hand value: ${m[1]}`;
    }

    if (/^\d+: (vos|rival|parda)/.test(text)) {
      return text
        .replace(/\bvos\b/g, "you")
        .replace(/\brival\b/g, "opponent")
        .replace(/\bparda\b/g, "tie");
    }

    if ((m = text.match(/^Compartí el código ([A-F0-9]{6})\.$/))) {
      return `Share room code ${m[1]}.`;
    }

    if (text.startsWith("Error del bot: ")) {
      return "Bot error: " + translate(text.slice(15));
    }

    if (text.startsWith("Prueba fallida: ")) {
      return "Test failed: " + translate(text.slice(15));
    }

    return text;
  }

  /*
   Existing rules emit Spanish sentences. Convert those sentences at the
   logging boundary into structured events before saving shared state.
   The renderer also supports strings from older saved rooms.
  */
  function makeEvent(text) {
    if (text && typeof text === "object") return text;

    let m;

    if ((m = text.match(/^Nueva mano\. Es mano Jugador ([12])\.$/))) {
      return {type: "new_hand", player: Number(m[1]) - 1};
    }

    if ((m = text.match(/^Jugador ([12]) juega (\d+) de (espada|basto|oro|copa)\.$/))) {
      return {
        type: "card_played",
        player: Number(m[1]) - 1,
        number: Number(m[2]),
        suit: m[3]
      };
    }

    if (text === "Baza parda.") return {type: "trick_tied"};

    if ((m = text.match(/^Jugador ([12]) gana la baza\.$/))) {
      return {type: "trick_won", player: Number(m[1]) - 1};
    }

    if ((m = text.match(/^Jugador ([12]) ganó la partida\.$/))) {
      return {type: "game_won", player: Number(m[1]) - 1};
    }

    if ((m = text.match(/^Jugador ([12]): (.+)\.$/))) {
      return {
        type: "bid",
        player: Number(m[1]) - 1,
        bid: {
          "Truco": "truco",
          "Retruco": "retruco",
          "Vale cuatro": "vale_four",
          "Envido": "envido",
          "Real envido": "real_envido",
          "Falta envido": "falta_envido",
          "Quiero": "accept",
          "No quiero el envido": "decline_envido"
        }[m[2]] || m[2]
      };
    }

    if ((m = text.match(/^Envido querido: (\d+) a (\d+)\.$/))) {
      return {
        type: "envido_scores",
        scores: [Number(m[1]), Number(m[2])]
      };
    }

    if ((m = text.match(/^Jugador ([12]) suma (\d+) de envido\.$/))) {
      return {
        type: "points",
        player: Number(m[1]) - 1,
        points: Number(m[2]),
        reason: "envido"
      };
    }

    if ((m = text.match(/^Jugador ([12]) suma (\d+) por (.+)\.$/))) {
      return {
        type: "points",
        player: Number(m[1]) - 1,
        points: Number(m[2]),
        reason: {
          "truco no querido": "declined_truco",
          "irse al mazo": "fold",
          "la mano": "hand"
        }[m[3]] || m[3]
      };
    }

    return {type: "legacy", text: String(text)};
  }

  function formatEvent(input) {
    const e = typeof input === "string" ? makeEvent(input) : input;
    if (!e) return "";

    const es = language === "es";
    const p = player(e.player);

    switch (e.type) {
      case "new_hand":
        return es
          ? `Nueva mano. Es mano ${p}.`
          : `New hand. ${p} leads.`;

      case "card_played":
        return es
          ? `${p} juega ${displayCard(e.number, e.suit)}.`
          : `${p} plays ${displayCard(e.number, e.suit)}.`;

      case "trick_tied":
        return es ? "Baza parda." : "Tied trick.";

      case "trick_won":
        return es ? `${p} gana la baza.` : `${p} wins the trick.`;

      case "game_won":
        return es ? `${p} ganó la partida.` : `${p} won the game.`;

      case "envido_scores":
        return es
          ? `Envido querido: ${e.scores[0]} a ${e.scores[1]}.`
          : `Envido accepted: ${e.scores[0]} to ${e.scores[1]}.`;

      case "bid": {
        const labels = {
          truco: "Truco",
          retruco: "Retruco",
          vale_four: "Vale cuatro",
          envido: "Envido",
          real_envido: "Real envido",
          falta_envido: "Falta envido",
          accept: es ? "Quiero" : "Accept",
          decline_envido: es ? "No quiero el envido" : "Decline envido"
        };
        return `${p}: ${labels[e.bid] || e.bid}.`;
      }

      case "points": {
        const reasons = es ? {
          envido: "el envido",
          declined_truco: "truco no querido",
          fold: "irse al mazo",
          hand: "la mano"
        } : {
          envido: "envido",
          declined_truco: "a declined truco bid",
          fold: "a fold",
          hand: "the hand"
        };
        const reason = reasons[e.reason] || e.reason;

        return es
          ? `${p} suma ${e.points} por ${reason}.`
          : `${p} scores ${e.points} for ${reason}.`;
      }

      default:
        return translate(e.text || "");
    }
  }

  window.TrucoUI = {
    translate,
    makeEvent,
    formatEvent,
    get language() { return language; }
  };

  /* The complete visual theme is embedded here. */
  const style = document.createElement("style");
  style.textContent = `
    :root {
      background: #09231b;
      color: #faf4e6;
    }
    body {
      background:
        radial-gradient(ellipse at top, #234938 0, transparent 60%),
        #09231b;
      min-height: 100vh;
    }
    main { max-width: 1100px; }
    .panel {
      background: linear-gradient(145deg, #193b2d, #112d23);
      border-color: #52725a;
      box-shadow: 0 12px 30px #0002;
    }
    button:not(.illustrated-card) {
      transition: background .15s ease, transform .15s ease;
    }
    button:active:enabled { transform: translateY(1px); }
    button:focus-visible, select:focus-visible, input:focus-visible {
      outline: 3px solid #e8bd60;
      outline-offset: 3px;
    }
    .tablearea {
      background:
        repeating-radial-gradient(
          circle at 30% 20%,
          #ffffff03 0,
          #ffffff03 1px,
          transparent 1px,
          transparent 4px
        ),
        radial-gradient(ellipse at center, #327449, #17412d);
      border: 6px solid #765335;
      box-shadow: inset 0 0 32px #0005, 0 6px 16px #0003;
      padding: 20px;
    }
    .cards { gap: 12px; min-height: 157px; }
    .illustrated-card {
      width: 96px;
      height: 145px;
      padding: 0;
      border: 0;
      border-radius: 12px;
      background: transparent !important;
      box-shadow: 0 6px 12px #0005;
      overflow: hidden;
      display: inline-block;
      animation: cardDeal .3s ease-out both;
      transition: transform .15s ease, box-shadow .15s ease;
    }
    .illustrated-card svg { display: block; width: 100%; height: 100%; }
    button.illustrated-card:hover:enabled {
      transform: translateY(-8px) rotate(-1deg);
      box-shadow: 0 13px 20px #0006;
    }
    button.illustrated-card:disabled {
      opacity: .88;
      cursor: default;
    }
    .illustrated-card.card-back { opacity: 1; }
    .language-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      max-width: 1060px;
      margin: 16px auto 0;
      padding: 12px 16px;
      border-radius: 12px;
      background: #0e2b21;
      border: 1px solid #496449;
    }
    .language-bar label {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .language-bar small { color: #c5d4c3; }
    .guide-table { overflow-x: auto; }
    .guide-table table { min-width: 300px; }
    .example-cards {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      align-items: center;
      margin: 14px 0;
    }
    .guide-note {
      border-left: 4px solid #e8bd60;
      padding-left: 12px;
    }
    @keyframes cardDeal {
      from { opacity: 0; transform: translateY(-12px) scale(.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @media(max-width: 650px) {
      .illustrated-card { width: 83px; height: 125px; }
      .cards { min-height: 137px; gap: 9px; }
      .language-bar { margin: 12px 12px 0; }
    }
    @media(prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  /*
   Each suit is drawn with SVG paths. These are original simplified
   illustrations, not downloaded images or scans of a commercial deck.
  */
  function suitArtwork(suit) {
    if (suit === "espada") {
      return [
        h("path", {
          key: "blade",
          d: "M0 -20 L5 -10 L3 9 L-3 9 L-5 -10 Z",
          fill: "#c9dbe2", stroke: "#31556b", strokeWidth: 1.2
        }),
        h("path", {
          key: "guard",
          d: "M-10 9 Q0 5 10 9 L10 12 Q0 9 -10 12 Z",
          fill: "#d5a544", stroke: "#7a5424", strokeWidth: 1
        }),
        h("rect", {
          key: "grip", x: -2.5, y: 11, width: 5, height: 9,
          rx: 1, fill: "#a24633"
        }),
        h("circle", {
          key: "pommel", cx: 0, cy: 21, r: 3, fill: "#d5a544"
        })
      ];
    }

    if (suit === "basto") {
      return [
        h("path", {
          key: "club",
          d: "M-3 20 L-7 -9 Q-10 -22 0 -22 Q11 -22 7 -9 L3 20 Z",
          fill: "#568644", stroke: "#285338", strokeWidth: 1.6
        }),
        h("path", {
          key: "grain",
          d: "M0 -16 L0 14 M-5 -7 L2 -2 M5 -11 L0 -7 M-3 6 L2 10",
          fill: "none", stroke: "#a9bd60", strokeWidth: 2
        }),
        h("rect", {
          key: "handle", x: -3, y: 14, width: 6, height: 9,
          rx: 2, fill: "#8d5930"
        })
      ];
    }

    if (suit === "oro") {
      return [
        h("circle", {
          key: "outer", cx: 0, cy: 0, r: 19,
          fill: "#eac05c", stroke: "#9b6e25", strokeWidth: 2
        }),
        h("circle", {
          key: "inner", cx: 0, cy: 0, r: 14,
          fill: "none", stroke: "#fff0a7", strokeWidth: 2
        }),
        h("path", {
          key: "star",
          d: "M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z",
          fill: "#b9812d"
        })
      ];
    }

    return [
      h("path", {
        key: "bowl",
        d: "M-15 -16 L15 -16 Q13 3 0 5 Q-13 3 -15 -16 Z",
        fill: "#c95b45", stroke: "#813c30", strokeWidth: 1.5
      }),
      h("path", {
        key: "rim",
        d: "M-15 -16 Q0 -21 15 -16",
        fill: "none", stroke: "#edc56b", strokeWidth: 4
      }),
      h("path", {
        key: "stem",
        d: "M0 5 L0 17 M-10 21 L10 21 M0 17 L-10 21 M0 17 L10 21",
        fill: "none", stroke: "#c49b46", strokeWidth: 4
      }),
      h("path", {
        key: "shine",
        d: "M-8 -10 Q-7 -2 -3 0",
        fill: "none", stroke: "#f2b18a", strokeWidth: 2
      })
    ];
  }

  function faceArtwork(number, suit) {
    const color = {
      espada: "#315b81",
      basto: "#497640",
      oro: "#ad7d2c",
      copa: "#a74435"
    }[suit];

    const pieces = [
      h("path", {
        key: "robe",
        d: "M31 93 Q35 65 50 65 Q65 65 69 93 Z",
        fill: color, stroke: "#554231", strokeWidth: 1.5
      }),
      h("circle", {
        key: "head", cx: 50, cy: 55, r: 10,
        fill: "#e3b88c", stroke: "#79593c", strokeWidth: 1
      }),
      h("path", {
        key: "hair",
        d: "M40 54 Q38 39 50 42 Q63 41 60 55 L57 49 L43 49 Z",
        fill: "#594132"
      }),
      h("circle", {key: "eye1", cx: 47, cy: 55, r: 1, fill: "#493729"}),
      h("circle", {key: "eye2", cx: 53, cy: 55, r: 1, fill: "#493729"}),
      h("path", {
        key: "belt", d: "M35 80 L65 80",
        stroke: "#e7c36a", strokeWidth: 4
      })
    ];

    if (number === 12) {
      pieces.push(h("path", {
        key: "crown",
        d: "M39 45 L37 33 L44 38 L50 30 L56 38 L63 33 L61 45 Z",
        fill: "#e5b647", stroke: "#8e652d", strokeWidth: 1
      }));
    } else if (number === 11) {
      pieces.push(
        h("path", {
          key: "horse",
          d: "M20 102 L24 87 L35 81 L34 70 L42 75 L46 87 L38 100 Z",
          fill: "#d5c5a2", stroke: "#6c5c43", strokeWidth: 1.5
        }),
        h("circle", {key: "horseeye", cx: 36, cy: 79, r: 1.3, fill: "#3f3428"})
      );
    } else {
      pieces.push(h("path", {
        key: "hat",
        d: "M38 47 L42 37 L56 37 L62 47 Z",
        fill: "#dcb35b", stroke: "#806039", strokeWidth: 1
      }));
    }

    pieces.push(h("g", {
      key: "suit",
      transform: "translate(76 105) scale(.5)"
    }, suitArtwork(suit)));

    return pieces;
  }

  const pipLayouts = {
    1: [[50, 74]],
    2: [[50, 48], [50, 100]],
    3: [[50, 42], [50, 74], [50, 106]],
    4: [[33, 48], [67, 48], [33, 100], [67, 100]],
    5: [[33, 43], [67, 43], [50, 74], [33, 105], [67, 105]],
    6: [[33, 43], [67, 43], [33, 74], [67, 74], [33, 105], [67, 105]],
    7: [[33, 39], [67, 39], [33, 63], [67, 63], [50, 84], [33, 110], [67, 110]]
  };

  function cardSVG(c, back) {
    if (back) {
      return h("svg", {
        viewBox: "0 0 100 150",
        "aria-hidden": "true"
      },
        h("rect", {
          x: 1, y: 1, width: 98, height: 148, rx: 11,
          fill: "#f4e8c9", stroke: "#cfb577", strokeWidth: 2
        }),
        h("rect", {
          x: 7, y: 7, width: 86, height: 136, rx: 7,
          fill: "#224d72"
        }),
        Array.from({length: 9}, (_, i) =>
          h("path", {
            key: "line" + i,
            d: `M10 ${15 + i * 15} L50 ${35 + i * 10} L90 ${15 + i * 15}`,
            fill: "none", stroke: "#6689a4", strokeWidth: 1.2
          })
        ),
        h("circle", {
          cx: 50, cy: 75, r: 27,
          fill: "#183b58", stroke: "#e1bc6b", strokeWidth: 2
        }),
        h("text", {
          x: 50, y: 80, textAnchor: "middle",
          fill: "#fff1c8", fontSize: 12, fontWeight: 800,
          fontFamily: "system-ui, sans-serif"
        }, "TRUCO")
      );
    }

    const color = {
      espada: "#315b81",
      basto: "#356c3b",
      oro: "#a87924",
      copa: "#aa4336"
    }[c.s];

    const pips = c.n < 10
      ? pipLayouts[c.n].map(([x, y], i) =>
          h("g", {
            key: "pip" + i,
            transform: `translate(${x} ${y}) scale(${c.n === 1 ? 1.25 : .55})`
          }, suitArtwork(c.s))
        )
      : faceArtwork(c.n, c.s);

    return h("svg", {
      viewBox: "0 0 100 150",
      "aria-hidden": "true"
    },
      h("rect", {
        x: 1, y: 1, width: 98, height: 148, rx: 11,
        fill: "#fff8e7", stroke: "#d8bc7b", strokeWidth: 2
      }),
      h("rect", {
        x: 6, y: 6, width: 88, height: 138, rx: 7,
        fill: "none", stroke: "#eadbb7", strokeWidth: 1
      }),
      h("text", {
        x: 12, y: 26, fill: color,
        fontSize: 20, fontWeight: 800,
        fontFamily: "Georgia, serif"
      }, String(c.n)),
      h("g", {transform: "translate(81 19) scale(.31)"}, suitArtwork(c.s)),
      pips,
      h("g", {transform: "rotate(180 50 75)"},
        h("text", {
          x: 12, y: 26, fill: color,
          fontSize: 20, fontWeight: 800,
          fontFamily: "Georgia, serif"
        }, String(c.n)),
        h("g", {transform: "translate(81 19) scale(.31)"}, suitArtwork(c.s))
      )
    );
  }

  /* Replace the original card component, keeping its interface. */
  Card = function IllustratedCard({c, onClick, disabled, back}) {
    if (back) {
      return h("div", {
        className: "illustrated-card card-back",
        role: "img",
        "aria-label": language === "es" ? "Carta oculta" : "Hidden card"
      }, cardSVG(null, true));
    }

    return h("button", {
      className: "illustrated-card",
      onClick,
      disabled,
      "aria-label": displayCard(c.n, c.s),
      title: displayCard(c.n, c.s)
    }, cardSVG(c, false));
  };

  const guideContent = {
    es: {
      title: "Cómo jugar",
      intro: "Truco argentino para dos personas, a 30 puntos, con 40 cartas españolas y sin flor. Del 0 al 14 estás en malas; desde 15, en buenas.",
      cardsTitle: "Cartas y orden de fuerza",
      cardsIntro: "Cada jugador recibe tres cartas. No se usan 8 ni 9. Este es el orden de mayor a menor:",
      ranks: [
        ["1", "1 de espada"],
        ["2", "1 de basto"],
        ["3", "7 de espada"],
        ["4", "7 de oro"],
        ["5–14", "3, 2, los otros 1, 12, 11, 10, los otros 7, 6, 5, 4"]
      ],
      rankHead: ["Orden", "Carta o grupo"],
      trickTitle: "Turnos, bazas y pardas",
      tricks: [
        "El jugador mano sale primero. Cada jugador pone una carta: la más fuerte gana la baza. Quien ganó sale en la siguiente; después de una parda, sale el mano en esta variante.",
        "Ganás la mano si obtenés dos bazas. Si la primera es parda, decide la segunda. Si la segunda es parda, gana quien ganó la primera.",
        "Si cada jugador ganó una y la tercera es parda, gana quien ganó la primera. Si las tres son pardas, gana el mano."
      ],
      trucoTitle: "Truco: subir el valor de la mano",
      truco: [
        "Sin cantar, la mano vale 1. Truco vale 2, retruco 3 y vale cuatro 4. Respondé Quiero, No quiero o subí la apuesta.",
        "Rechazar truco concede 1 punto; rechazar retruco, 2; rechazar vale cuatro, 3. Ir al mazo concede el valor ya aceptado.",
        "Después de aceptar una subida, solo quien la aceptó puede proponer la siguiente, en su turno. También se puede subir directamente al responder.",
        "Mentir es parte del juego: podés cantar con cartas malas para intentar que el rival no quiera."
      ],
      envidoTitle: "Envido: contar los tantos",
      envido: [
        "Con dos cartas del mismo palo, sumá sus valores y agregá 20. Las figuras —10, 11 y 12— valen cero. Con tres del mismo palo, elegí las dos mejores.",
        "Sin dos cartas del mismo palo, usá el mayor valor de envido de una sola carta. Si los tantos empatan, gana el mano.",
        "Podés cantar durante la primera baza, antes de jugar tu primera carta. Si te cantan truco en ese momento, podés pedir envido primero; después se vuelve al truco.",
        "Esta versión calcula y muestra los tantos automáticamente: no se declaran números inventados."
      ],
      example: "Ejemplo: 7 de oro + 6 de oro = 33 de envido.",
      bidsTitle: "Apuestas de envido",
      bids: [
        "Envido vale 2 y real envido vale 3. Se permiten envido–envido, envido–real y envido–envido–real. Se puede cerrar una cadena con falta envido.",
        "No se vuelve a envido después de real ni se sube después de falta. Rechazar el primer canto concede 1; rechazar una subida concede el total de los cantos anteriores.",
        "Ejemplo: rechazar envido–envido concede 2. Rechazar envido–envido–real concede 4."
      ],
      falta: "Variante de falta envido elegida: si ambos están en malas, el ganador cobra lo necesario para llegar a 15. Si alguno está en buenas, cobra lo que le falta al jugador con más puntos para llegar a 30. La falta reemplaza las apuestas anteriores.",
      botsTitle: "Bots y salas privadas",
      bots: [
        "Fácil usa decisiones poco consistentes y bluffs simples. Medio intenta ahorrar cartas y hace bluffs situacionales. Difícil estima cartas desconocidas y adapta sus respuestas a tus bluffs observados al revelar manos.",
        "Los bots no consultan tu mano oculta para decidir. Más difícil no significa simplemente mentir más.",
        "Para multijugador, creá una sala y compartí el código. Tu amigo entra desde otro navegador o dispositivo. El creador inicia la siguiente mano.",
        "Cada jugador puede elegir su idioma. Conservá el mismo navegador para recuperar tu identidad anónima. Borrar sus datos puede hacerte perder el acceso a tu asiento."
      ],
      privacy: "Versión casual entre amigos: las cartas del rival están ocultas en pantalla, no en los datos compartidos. Inspeccionar o modificar esos datos puede permitir trampas. No hay apuestas de dinero."
    },
    en: {
      title: "How to play",
      intro: "Argentinian truco for two players, using a 40-card Spanish deck, played to 30 points without flor. Scores from 0 to 14 are called malas; 15 and above are buenas.",
      cardsTitle: "Cards and strength",
      cardsIntro: "Each player receives three cards. There are no 8s or 9s. Cards rank from strongest to weakest as follows:",
      ranks: [
        ["1", "1 of swords"],
        ["2", "1 of clubs"],
        ["3", "7 of swords"],
        ["4", "7 of coins"],
        ["5–14", "3s, 2s, other 1s, 12s, 11s, 10s, other 7s, 6s, 5s, 4s"]
      ],
      rankHead: ["Rank", "Card or group"],
      trickTitle: "Turns, tricks, and ties",
      tricks: [
        "The mano player leads first. Each player plays one card; the stronger card wins the trick. The winner leads next. In this variant, the mano leads after a tied trick.",
        "Win two tricks to win the hand. If the first trick ties, the second decides. If the second ties, the first trick’s winner wins the hand.",
        "If each player wins one trick and the third ties, the first trick’s winner wins the hand. If all three tie, the mano wins."
      ],
      trucoTitle: "Truco: raising the hand’s value",
      truco: [
        "Without a bid, the hand is worth 1 point. Truco raises it to 2, retruco to 3, and vale cuatro to 4. Respond with Accept, Decline, or a higher bid.",
        "Declining truco gives the bidder 1 point; declining retruco gives 2; declining vale cuatro gives 3. Folding gives your opponent the already accepted hand value.",
        "After accepting a raise, only the accepting player can propose the next raise on their turn. You can also raise directly when responding.",
        "Bluffing is part of truco: you may bid with weak cards to make your opponent decline."
      ],
      envidoTitle: "Envido: counting your score",
      envido: [
        "With two cards of the same suit, add their values and 20. Face cards—10, 11, and 12—count as zero. With three cards of one suit, choose the best pair.",
        "Without a matching suit pair, use your highest single-card envido value. The mano wins tied envido scores.",
        "You can bid during the first trick, before playing your first card. If your opponent bids truco then, you can ask for envido first; the truco response resumes afterward.",
        "This version calculates and reveals envido scores automatically; players cannot announce invented scores."
      ],
      example: "Example: 7 of coins + 6 of coins = 33 envido points.",
      bidsTitle: "Envido bids",
      bids: [
        "Envido is worth 2 points and real envido 3. Valid combinations include envido–envido, envido–real, and envido–envido–real. A chain may end with falta envido.",
        "You cannot return to envido after real, or raise after falta. Declining the first bid gives 1 point; declining a raise gives the total of the preceding bids.",
        "Example: declining envido–envido gives 2 points. Declining envido–envido–real gives 4."
      ],
      falta: "Chosen falta envido variant: if both players are in malas, the winner receives enough points to reach 15. If either is in buenas, the award is the number of points the leading player needs to reach 30. Falta replaces the earlier bid values.",
      botsTitle: "Bots and private rooms",
      bots: [
        "Easy uses inconsistent decisions and simple bluffs. Medium tries to conserve cards and makes situational bluffs. Hard estimates unknown cards and adapts its responses to your bluffs observed when hands are revealed.",
        "Bots do not inspect your hidden hand to make decisions. Harder does not simply mean more frequent bluffing.",
        "For multiplayer, create a room and share its code. Your friend joins from another browser or device. The creator starts the next hand.",
        "Each player chooses their own language. Keep the same browser to recover your anonymous identity. Clearing browser data may lose access to your seat."
      ],
      privacy: "Casual version for friends: your opponent’s cards are hidden on screen, not in the shared data. Inspecting or modifying that data can allow cheating. There is no money wagering."
    }
  };

  Guide = function BilingualGuide() {
    const t = guideContent[language];

    function paragraphs(items) {
      return items.map((text, i) => h("p", {key: i}, text));
    }

    function section(title, children, open = false) {
      return h("details", {open},
        h("summary", null, title),
        children
      );
    }

    return h("section", {className: "panel"},
      h("h2", null, t.title),
      h("p", null, t.intro),

      section(t.cardsTitle, [
        h("p", {key: "intro"}, t.cardsIntro),
        h("div", {key: "table", className: "guide-table"},
          h("table", null,
            h("thead", null,
              h("tr", null,
                t.rankHead.map((label, i) => h("th", {key: i}, label))
              )
            ),
            h("tbody", null,
              t.ranks.map((row, i) =>
                h("tr", {key: i},
                  row.map((value, j) => h("td", {key: j}, value))
                )
              )
            )
          )
        )
      ], true),

      section(t.trickTitle, paragraphs(t.tricks)),
      section(t.trucoTitle, paragraphs(t.truco)),

      section(t.envidoTitle, [
        ...paragraphs(t.envido),
        h("div", {key: "example", className: "example-cards"},
          h(Card, {
            c: {n: 7, s: "oro", id: "guide-oro7"},
            disabled: true
          }),
          h("strong", null, "+"),
          h(Card, {
            c: {n: 6, s: "oro", id: "guide-oro6"},
            disabled: true
          }),
          h("strong", null, "= 33")
        ),
        h("p", {key: "caption"}, t.example)
      ]),

      section(t.bidsTitle, [
        ...paragraphs(t.bids),
        h("p", {key: "falta", className: "guide-note"}, t.falta)
      ]),

      section(t.botsTitle, [
        ...paragraphs(t.bots),
        h("p", {key: "privacy", className: "guide-note"}, t.privacy)
      ])
    );
  };

  /*
   Wrap rather than replace the rules engine. Changing language therefore
   does not reset the current hand or write a preference into shared state.
  */
  const OriginalApp = App;

  function LocalizedApp() {
    const [selected, setSelected] = React.useState(language);

    language = selected;
    document.documentElement.lang = selected;

    function changeLanguage(event) {
      const next = event.target.value;
      language = next;

      try {
        localStorage.setItem("truco-language", next);
      } catch (_) {}

      setSelected(next);
    }

    return h(React.Fragment, null,
      h("div", {className: "language-bar"},
        h("small", null,
          selected === "es"
            ? "Cartas ilustradas · Jugá con amigos"
            : "Illustrated cards · Play with friends"
        ),
        h("label", null,
          selected === "es" ? "Idioma" : "Language",
          h("select", {
            value: selected,
            onChange: changeLanguage,
            "aria-label": selected === "es" ? "Elegir idioma" : "Choose language"
          },
            h("option", {value: "es"}, "Español"),
            h("option", {value: "en"}, "English")
          )
        )
      ),
      h(OriginalApp)
    );
  }

  ReactDOM.createRoot(document.getElementById("root"))
    .render(h(LocalizedApp));
})();
