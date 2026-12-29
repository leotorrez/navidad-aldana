import { useEffect, useMemo, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Mascotas: Cat, Leo y Tango.                                        */
/*  Se usan emojis Unicode para que se vean en cualquier dispositivo.  */
/*  Si más adelante tenés emojis propios (por ejemplo de Discord),     */
/*  podés reemplazar estas cadenas por sus imágenes sin tocar nada más.*/
/* ------------------------------------------------------------------ */
const PETS = [
  { id: "cat", emoji: "🐱", name: "Cat" },
  { id: "leo", emoji: "🦁", name: "Leo" },
  { id: "tango-boy", emoji: "🕺", name: "Tango" },
  { id: "tango-girl", emoji: "💃", name: "Tango" },
];

/* ------------------------------------------------------------------ */
/*  Build the snowflakes once (positions/speeds are stable across     */
/*  renders; re-mounting them would restart the CSS animations).       */
/* ------------------------------------------------------------------ */
function buildSnow(count) {
  const flakes = [];
  for (let i = 0; i < count; i++) {
    const r = (key) => Math.random();
    flakes.push({
      id: i,
      left: r() * 100,
      size: 2.5 + r() * 6,
      duration: 7 + r() * 12,
      delay: -r() * 20,
      drift: 30 + r() * 70,
      opacity: 0.35 + r() * 0.55,
      blur: r() > 0.75 ? 1 : 0,
    });
  }
  return flakes;
}

function buildHearts(count) {
  const hearts = [];
  for (let i = 0; i < count; i++) {
    const r = () => Math.random();
    hearts.push({
      id: i,
      left: r() * 100,
      size: 10 + r() * 16,
      duration: 6 + r() * 7,
      delay: r() * 12,
      sway: (r() - 0.5) * 80,
    });
  }
  return hearts;
}

function Snow({ count = 70 }) {
  const flakes = useMemo(() => buildSnow(count), [count]);
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className={`flake${f.blur ? " flake--blur" : ""}`}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            "--drift": `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

function TwinklingLights() {
  // A string of little bulbs swaying across the top of the page.
  const bulbs = 14;
  return (
    <div className="lights" aria-hidden="true">
      {Array.from({ length: bulbs }).map((_, i) => (
        <span
          key={i}
          className={`bulb bulb--${i % 4}`}
          style={{ animationDelay: `${i * 0.22}s` }}
        />
      ))}
    </div>
  );
}

function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 34 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 62,
        size: 1.5 + Math.random() * 2.5,
        delay: Math.random() * 5,
        duration: 2.5 + Math.random() * 3,
      })),
    [],
  );
  return (
    <div className="stars" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function Tree({ lit }) {
  // Pure-CSS Christmas tree with blinking fairy lights.
  return (
    <div className={`tree${lit ? " tree--lit" : ""}`} aria-hidden="true">
      <div className="tree__star">★</div>
      <div className="tree__tier tree__tier--top">
        <span className="tree__lights">
          {Array.from({ length: 4 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${i * 0.35}s` }} />
          ))}
        </span>
      </div>
      <div className="tree__tier tree__tier--mid">
        <span className="tree__lights">
          {Array.from({ length: 4 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${0.15 + i * 0.35}s` }} />
          ))}
        </span>
      </div>
      <div className="tree__tier tree__tier--base">
        <span className="tree__lights">
          {Array.from({ length: 6 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${0.05 + i * 0.3}s` }} />
          ))}
        </span>
      </div>
      <div className="tree__trunk" />
      <div className="tree__ground" />
    </div>
  );
}

function FloatingHearts({ active }) {
  const hearts = useMemo(() => buildHearts(14), []);
  if (!active) return null;
  return (
    <div className="hearts" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="heart"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            "--sway": `${h.sway}px`,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Mascotas decorando la escena: una fila de emojis que rebota.       */
/* ------------------------------------------------------------------ */
function PetBanner() {
  return (
    <div className="pets" aria-label="Cat, Leo y Tango">
      {PETS.map((pet, i) => (
        <span
          key={pet.id}
          className="pet"
          title={pet.name}
          aria-hidden="true"
          style={{ animationDelay: `${i * 0.35}s` }}
        >
          {pet.emoji}
        </span>
      ))}
      <span className="pets__label" aria-hidden="true"></span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Palabras lindas                                                    */
/* ------------------------------------------------------------------ */
const KIND_WORDS = [
  "Hacés que los días comunes se sientan mágicos. ✨",
  "Mi tango favorito es el que bailo con vos. 🕺💃",
  "Tu risa es mi sonido preferido en todo el mundo.",
  "Kitty, sos la gatita más linda y más buena del mundo. 🐱",
  "Tenés el corazón más grande y cálido, y soy tan feliz de que lata por mí.",
  "Convertís cada momento chiquito en un recuerdo que quiero guardar para siempre.",
  "Gracias por ser la mejor parte de cada día.",
];

function KindWords() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % KIND_WORDS.length);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="words" key={index}>
      {KIND_WORDS[index]}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  Sorpresa                                                           */
/* ------------------------------------------------------------------ */
// Ideas investigadas y adaptadas al contexto: somos novios (después de meses
// de salir), nos conocimos bailando tango, nos gusta el ilusionismo y su
// apodo es Kitty. Por eso dominan lo lindo, lo jugado y la emoción fresca.
// La Navidad sí queda (es una tarjeta navideña); lo que se evita es mencionar
// lo reciente de la relación. Si borrás o editás mensajes, el contador y el
// total del mazo se actualizan solos (no hay ninguna lista duplicada).
const SURPRISE_MESSAGES = [
  // ── Ser novios (lo que se siente) ───────────────────────────────────
  "Me encanta decirlo en voz alta: sos mi novia. 🗣️💗",
  "Desde que estoy con vos me dura la sonrisa de la cara. 😁",
  "Ya quiero que sepas que elegí a la mejor. 🏆",

  // ── Tango (nos conocimos ahí) ───────────────────────────────────────
  "Que el tango sea en abrazo cerrado explica todo: desde que te abrazo no me quiero soltar. 🤗",
  "Mi mejor tanda es la que bailo con vos, aunque se termine la música. 🎶❤️",
  "Si la vida es una milonga, quiero bailarla entera con vos. 💃🕺",
  "Con vos el tango tiene otro sabor, y no es chamuyo. 😉",
  "No sabía que se podía encontrar a alguien así en una clase de baile. Gracias, tango. 🎩",
  "Tenés una forma de pisar la pista que me vuelve loco. 🐾💃",

  // ── Ilusionismo / magia ──────────────────────────────────────────────
  "Sos la magia que no necesito entender, solo disfrutar. 🪄",
  "Abracadabra, y de repente estoy sonriendo todo el día. ✨😄",
  "No es ilusión: lo nuestro es de verdad. 🎩❤️",
  "Con vos hasta el truco más simple sale perfecto. 🎯",
  "Sos el mejor truco de magia que me pasó en la vida. 🎁",
  "Dicen que la magia es solo ilusión, pero con vos la siento real. 💫",
  "La magia existe: tiene tu nombre y tu sonrisa. 😊✨",
  "Mi truco favorito es hacerte reír, y con vos siempre me sale. 😂🪄",
  "No sé si soy buen ilusionista, pero con vos quiero hacer magia de verdad: sorprenderte cada día. 🎩💛",

  // ── Kitty 🐱 ────────────────────────────────────────────────────────
  "Nunca pensé que una gatita me iba a enamorar tanto. 🐾❤️",
  "Kitty, tenés todas las vidas que quieras, pero yo quiero pasar esta con vos. 🐱✨",
  "Las gatitas son independientes y cariñosas a la vez; vos sos las dos cosas y más. 🐾💛",
  "Si ronroneás bajito cuando nos abrazamos, se me cae el corazón a pedazos. 🐈‍⬛",
  "Kitty, sos mi lugar favorito con forma de persona. 🐾🏡",
  "Que me ronde la gatita más linda del mundo es más de lo que podía pedir. 🐈💫",

  // ── Gracias, porque sos la mejor ─────────────────────────────────────
  "Gracias por las risas, las charlas largas y por hacerme sentir en casa. 🏠💛",
  "Gracias por tu paciencia, tu cariño y por tu forma tan tuya de hacerme feliz. 🌷",
  "Gracias por cada mensaje lindo y cada ratito que compartimos. 💬💗",
  "Gracias por ser la mejor parte de mis días. ☀️",
  "Gracias por tus ojos, tus abrazos, tu forma de mirarme y por hacerme sonreír sin hacer nada. 😊",
  "Gracias por ser mi persona favorita para bailar, para reír y para estar tranquilos. 💫",
  "Gracias por elegirme, y por ser tan buena conmigo. 💝",
  "Gracias por hacerme sentir que todo está bien con solo estar cerca. 🤗",
  "Gracias por tu forma de reír, de contar las cosas y de abrazar. 💞",

  // ── Ligero, chistoso y cursi (para el resto del año) ─────────────────
  "Sos la combinación perfecta de dulce y un poquito loca. 🍬🤪",
  "Cada vez que pienso en vos me sale una sonrisa tonta. 😊",
  "Me encanta cómo brillan tus ojos cuando algo te emociona. ✨",
  "Me gusta cómo me mirás cuando pensás que no me doy cuenta. 👀💛",
  "Tu nombre es mi palabra favorita. 🗣️💖",
  "Tu risa es mi despertador favorito. ⏰😂",
  "Me encanta que con vos nunca falten risas. 😆",
  "Tu felicidad es mi meta favorita. 🎯💛",
  "Gracias por cada mate compartido y cada sobremesa. ",
  "Tu manera de mirarme me hace sentir en casa. 🏠",
  "Sos la casualidad más linda que me pasó en la vida. 🍀",
  "Me gusta que hasta lo cotidiano sea especial cuando estás vos. 🌟",
  "Si pudiera pedir un deseo, pediría más tiempo a tu lado. ⏳",
  "Sos mi lugar favorito, mi persona favorita, mi todo. ❤️",
  "Gracias por quererme tal como soy, con mis virtudes y mis mañas. 🫶",
  "Me encanta cómo me tratás, como si valiera muchísimo. 👑",
  "Sos mi persona favorita para el silencio y para la alegría. 🌙",
  "Tu compañía es el mejor regalo que podría recibir. 🎁❤️",
  "Me encanta la forma en que cuidás a los que querés. 🥰",
  "Me encantan las charlas largas con vos y los mates de la tarde. 🧉",
  "Gracias por tu paciencia, tu humor y tu cariño infinito. ♾️💛",
  "Gracias por tantas sonrisas que me regalás sin darte cuenta. 😊",
  "Tu cariño es mi cosa favorita del mundo. 🌎❤️",
  "Gracias por hacer de lo simple algo extraordinario. 🌟",
  "Gracias por ser mi fan número uno y por creer en mí. 🏅",
  "También quiero ser tu refugio cuando necesites. ☂️❤️",
];

// Orden barajado (Fisher–Yates) para que la primera vez no salgan siempre
// en el mismo orden; el botón "Abrir otro regalito" recorre esta lista.
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// La lista de mensajes se numera sola en consola (solo en desarrollo) para
// ver de un vistazo cuántos hay y detectar duplicados o textos viejos.
if (import.meta.env.DEV) {
  console.info(
    `[Sorpresa] ${SURPRISE_MESSAGES.length} mensajes, ${new Set(SURPRISE_MESSAGES).size} únicos`,
  );
}

function Surprise({ onClose }) {
  const deck = useMemo(() => shuffle(SURPRISE_MESSAGES), []);
  const [i, setI] = useState(0);
  const msg = deck[i];
  const count = deck.length;
  const progress = `${i + 1} / ${count}`;
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Una sorpresita para vos"
      onClick={onClose}
    >
      <div className="gift-card" onClick={(e) => e.stopPropagation()}>
        <div className="gift-card__bow" aria-hidden="true">
          🎁
        </div>
        <p
          className="gift-card__progress"
          aria-live="polite"
          data-count={count}
        >
          Regalito {progress}
        </p>
        <p className="gift-card__msg" key={i}>
          {msg}
        </p>
        <div className="gift-card__actions">
          <button
            className="btn"
            data-count={count}
            onClick={() => setI((v) => (v + 1) % deck.length)}
          >
            Abrir otro regalito
          </button>
          <button className="btn btn--ghost" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */
export default function App() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [lit, setLit] = useState(false);
  const rootRef = useRef(null);

  // Gentle parallax tilt on pointer move (disabled for reduced motion).
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;
    const el = rootRef.current;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      el.style.setProperty("--tilt-x", `${(-y * 3).toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${(x * 3).toFixed(2)}deg`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLit(true), 900);
    return () => clearTimeout(t);
  }, []);

  // Close the surprise with Escape, and lock body scroll while it's open.
  useEffect(() => {
    if (!showSurprise) return;
    const onKey = (e) => {
      if (e.key === "Escape") setShowSurprise(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [showSurprise]);

  return (
    <div className="scene" ref={rootRef}>
      <div className="aurora" aria-hidden="true" />
      <TwinklingLights />
      <Starfield />
      <Snow count={70} />
      <FloatingHearts active={showSurprise} />

      <PetBanner />

      <main className="card">
        <div className="card__glow" aria-hidden="true" />

        <p className="eyebrow">Feliz Navidad, Kitty</p>

        <h1 className="headline">
          <span className="headline__line">Gracias</span>
          <span className="headline__line headline__line--accent">
            por ser la&nbsp;mejor
          </span>
        </h1>

        <p className="subline">
          Gracias, Aldana, por ser mi novia y por todos los meses que nos
          trajeron hasta acá. Nos conocimos bailando tango, y desde entonces la
          magia entre nosotros es lo único que no me hace falta explicar. Ojalá
          esta Navidad te traiga tanto cariño como el que me das cada día,
          Kitty. 🐱
        </p>

        <KindWords />

        <div className="card__bottom">
          <div className="tree-wrap">
            <Tree lit={lit} />
            <span className="tree-wrap__pets" aria-hidden="true">
              {PETS.map((pet) => (
                <span key={pet.id} className="pet pet--small" title={pet.name}>
                  {pet.emoji}
                </span>
              ))}
            </span>
          </div>
          <div className="actions">
            <button
              className="btn btn--primary"
              onClick={() => setShowSurprise(true)}
            >
              <span>Tocá tu sorpresa</span>
              <span className="btn__sparkle" aria-hidden="true">
                ✦
              </span>
            </button>
            <span className="signature">— con todo mi amor</span>
          </div>
        </div>
      </main>

      <footer className="footer">
        Hecho con ❤, tango y un poquito de magia 🪄
      </footer>

      {showSurprise && <Surprise onClose={() => setShowSurprise(false)} />}
    </div>
  );
}
