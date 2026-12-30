import React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Heart, Sparkles, Star, ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const gallery = [
  {
    src: "/gallery/davee-gallery-01-white-outfit-natural-enhanced.jpg",
    alt: "Daveena in her white outfit",
    note: "Simply beautiful.",
  },
  {
    src: "/gallery/davee-gallery-02-white-dress-enhanced.jpg",
    alt: "Daveena in a white dress",
    note: "A little sunshine.",
  },
  {
    src: "/gallery/davee-gallery-03-the-smile.jpg",
    alt: "Daveena in a blue dress",
    note: "That smile.",
  },
  {
    src: "/gallery/davee-gallery-04-casual-fashion-enhanced.jpg",
    alt: "Daveena on a casual day out",
    note: "Effortlessly her.",
  },
  {
    src: "/gallery/davee-gallery-05-sunglasses-outdoors-enhanced.jpg",
    alt: "Daveena outdoors",
    note: "A favourite view.",
  },
  {
    src: "/gallery/davee-gallery-01-red-jumper.png",
    alt: "Daveena in a red outfit",
    note: "Simply her.",
  },

  {
    src: "/gallery/davee-gallery-07-blue-dress-garden-enhanced.jpg",
    alt: "Daveena in the garden",
    note: "A beautiful moment.",
  },
  {
    src: "/gallery/davee-gallery-09-red-outfit-natural-enhanced.jpg",
    alt: "Daveena in a red outfit",
    note: "Simply her.",
  },
  {
    src: "/gallery/davee-gallery-06-pink-dress-beach-enhanced.jpg",
    alt: "Daveena by the beach",
    note: "A little magic.",
  },
];

const memories = [
  {
    src: "/memories/davee-memory-02-city-outing-natural-enhanced.jpg",
    alt: "A city outing together",
    note: "Little adventures",
  },
  {
    src: "/memories/davee-memory-03-white-outfits-natural-enhanced.jpg",
    alt: "A photograph together in white outfits",
    note: "Us, being us",
  },
  {
    src: "/memories/04-beach-memory-together.jpg",
    alt: "A beach memory together",
    note: "Days worth remembering",
  },
  {
    src: "/memories/05-dancing-candid.jpg",
    alt: "A candid dancing moment together",
    note: "The silly little moments",
  },
  {
    src: "/memories/06-walking-together.jpg",
    alt: "Walking together",
    note: "Side by side",
  },
  {
    src: "/memories/graduation.jpg",
    alt: "A graduation memory",
    note: "Proud moments",
  },
];

function Photo({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className={`photo-placeholder ${className}`}>
      <Heart size={22} strokeWidth={1.4} />
      <span>Photo unavailable</span>
      <small>{src.split("/").pop()}</small>
    </div>
  ) : (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function IntroCarousel() {
  const slides = [
    {
      src: "/gallery/davee-gallery-07.png",
      alt: "Daveena in a blue dress in the garden",
      note: "Just being you",
    },
    {
      src: "/gallery/davee-gallery-01.jpg",
      alt: "Daveena in a white outfit",
      note: "Simply beautiful",
    },
    {
      src: "/gallery/davee-gallery-02.jpg",
      alt: "Daveena in a white dress",
      note: "A little sunshine",
    },
    {
      src: "/gallery/davee-gallery-04.jpg",
      alt: "Daveena on a casual day out",
      note: "Effortlessly her",
    },
    {
      src: "/gallery/davee-hero-02.png",
      alt: "Daveena outdoors",
      note: "A favourite view",
    },
    {
      src: "/gallery/davee-gallery-06.png",
      alt: "Daveena by the beach",
      note: "A little magic",
    },
    {
      src: "/gallery/davee-letter-portrait.webp",
      alt: "Daveena by the beach",
      note: "A little magic",
    },
    {
      src: "/gallery/davee-gallery-11.jpg",
      alt: "Daveena by the beach",
      note: "A little magic",
    },
  ];
  const [active, setActive] = useState(0);
  const move = (direction) =>
    setActive(
      (current) => (current + direction + slides.length) % slides.length,
    );
  const previous = slides[(active - 1 + slides.length) % slides.length];
  const next = slides[(active + 1) % slides.length];

  return (
    <div
      className="intro-carousel"
      aria-label="A little collection of Davee photographs"
    >
      <button
        className="carousel-arrow carousel-prev"
        onClick={() => move(-1)}
        aria-label="Previous photo"
      >
        ‹
      </button>
      <div className="carousel-side carousel-side-prev">
        <Photo src={previous.src} alt={previous.alt} />
      </div>
      <motion.figure
        className="carousel-main"
        key={slides[active].src}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Photo src={slides[active].src} alt={slides[active].alt} />
        <figcaption>
          <span>{slides[active].note.toUpperCase()}</span>
          <span>♡</span>
        </figcaption>
      </motion.figure>
      <div className="carousel-side carousel-side-next">
        <Photo src={next.src} alt={next.alt} />
      </div>
      <button
        className="carousel-arrow carousel-next"
        onClick={() => move(1)}
        aria-label="Next photo"
      >
        ›
      </button>
      <div
        className="carousel-pagination"
        aria-label={`Photo ${active + 1} of ${slides.length}`}
      >
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            className={index === active ? "active" : ""}
            onClick={() => setActive(index)}
            aria-label={`Show photo ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <main>
      {/* HERO */}
      <section className="hero section" id="top">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <p className="eyebrow">
            <Sparkles size={13} /> A LITTLE DAY MADE EXTRA SPECIAL
          </p>

          <h1>
            Today is all
            <br />
            about <em>you,</em> Davee.
          </h1>

          <p className="hero-intro">
            A new year, a fresh little chapter, and another reason to celebrate
            the wonderful person you are.
          </p>

          <a className="text-link" href="#her-world">
            Step into your day <ArrowDown size={15} />
          </a>
        </motion.div>

        <div className="hero-foot">
          <span>MADE WITH A WHOLE LOT OF LOVE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro section" id="her-world">
        <motion.div
          className="section-kicker"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span>01 / HER DAY</span>
          <span className="fine-line" />
        </motion.div>

        <motion.div
          className="intro-feature"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="intro-copy">
            <h2>
              For the girl who makes ordinary days feel <em>special.</em>
            </h2>
            <div className="intro-note">
              <span className="intro-note-label">A LITTLE NOTE FOR YOU</span>
              <p>
                Today is a day to celebrate you — your laugh, your kindness,
                your little quirks, and all the things that make you, you.
              </p>
              <span className="intro-caption">
                A little reminder of how lovely you are.
              </span>
            </div>
          </div>
          <IntroCarousel />
        </motion.div>
      </section>

      {/* OUR MEMORIES */}
      <section className="memories section" id="memories">
        <div className="section-kicker">
          <span>03 / US, IN LITTLE MOMENTS</span>
          <span className="fine-line" />
        </div>

        <div className="memories-heading">
          <h2>
            Little moments,
            <br />
            lasting <em>memories.</em>
          </h2>

          <p className="memory-copy">
            A handful of snapshots, a thousand tiny moments, and memories that
            still make me smile. These are some of the pages from our little
            story — with plenty more waiting to be written.
          </p>
        </div>

        <div className="memory-grid">
          {memories.map((item, index) => (
            <motion.figure
              key={item.src}
              className="memory-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.08 }}
            >
              <Photo src={item.src} alt={item.alt} />

              <figcaption>
                <span>{item.note}</span>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* LETTER + BIRTHDAY FILM */}
      <section
        className={`letter-section section ${letterOpen ? "letter-is-open" : ""}`}
      >
        <div className={`letter-experience ${letterOpen ? "is-open" : ""}`}>
          <div className="letter-panel">
            <div className="letter-panel-wash" />
            <div className="letter-panel-content">
              <Heart className="letter-flower" size={25} strokeWidth={1.5} />

              <p className="eyebrow">A LITTLE SOMETHING FROM ME</p>

              <h2>
                Just a little
                <br />
                <em>something</em> from me.
              </h2>

              {!letterOpen && (
                <p className="letter-teaser">
                  Because some things are better said from the heart.
                </p>
              )}

              <button
                className="letter-button"
                onClick={() => setLetterOpen((open) => !open)}
                aria-expanded={letterOpen}
              >
                {letterOpen ? "Close your letter" : "Open your letter"}
                <span>♡</span>
              </button>

              <AnimatePresence initial={false}>
                {letterOpen && (
                  <motion.div
                    className="letter-content"
                    initial={{ opacity: 0, height: 0, y: 12 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: 12 }}
                    transition={{ duration: 0.55, ease: "easeInOut" }}
                  >
                    <p>My dear Davee,</p>

                    <p>
                      Happy birthday, beautiful. I hope this year brings you the
                      kind of happiness that stays, the kind of moments you wish
                      would last a little longer, and all the little things your
                      heart has been hoping for.
                    </p>

                    <p>
                      Keep being wonderfully, unapologetically you. You deserve
                      to feel celebrated today and every day.
                    </p>

                    <p className="letter-signoff">With love, always ♡</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <AnimatePresence>
            {letterOpen && (
              <motion.aside
                className="letter-film-panel"
                initial={{ opacity: 0, x: 70 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 70 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                aria-label="A little birthday film for Davee"
              >
                <div className="letter-film-heading">
                  <p className="eyebrow">A LITTLE FILM FOR YOU</p>
                  <span className="letter-film-caption">
                    A few moments, just for you.
                  </span>
                </div>

                <div className="letter-film-frame">
                  <video
                    key={
                      letterOpen ? "birthday-film-open" : "birthday-film-closed"
                    }
                    src="/video/davee-birthday-video.mp4"
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    aria-label="Birthday video for Davee"
                  />
                </div>

                <p className="letter-film-footnote">
                  A moment to keep, and replay whenever you like.
                </p>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CLOSING */}
      <section className="closing section">
        <Star className="closing-star" size={20} />

        <p className="eyebrow">AND BEFORE YOU GO...</p>

        <h2>
          May this year be
          <br />
          as lovely as <em>you are.</em>
        </h2>

        <p className="closing-note">
          Happy birthday, Daveena. Here's to more smiles, more adventures, and a
          year full of beautiful things.
        </p>

        <div className="closing-heart">♡</div>

        <span className="closing-date">01 · 01 · A BRAND NEW CHAPTER</span>
      </section>

      <footer>
        <span>MADE ESPECIALLY FOR DAVEE</span>
        <span>WITH LOVE · JANUARY 1ST</span>
      </footer>
    </main>
  );
}

export default App;
