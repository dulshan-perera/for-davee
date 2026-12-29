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

function App() {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top">
          for davee <span>♡</span>
        </a>
        <a className="nav-link" href="#memories">
          our little memories <span>↗</span>
        </a>
      </nav>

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

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="hero-frame">
            <Photo
              src="/hero/Floral%20Dress%20Beneath%20the%20Arch.jpg"
              alt="Daveena in her floral dress beneath the arch"
            />
          </div>

          <div className="hero-stamp">
            <span>01</span>
            <small>JANUARY</small>
          </div>

          <span className="hero-sparkle sparkle-one">✳</span>
          <span className="hero-sparkle sparkle-two">✧</span>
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
          className="intro-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2>
            For the girl who makes
            <br />
            ordinary days feel <em>special.</em>
          </h2>

          <div className="intro-note">
            <span className="tiny-star">✳</span>
            <p>
              Today is a day to celebrate you — your laugh, your kindness, your
              little quirks, and all the things that make you, you.
            </p>
          </div>
        </motion.div>
      </section>

      {/* DAVEENA'S GALLERY */}
      <section className="gallery-section section" id="gallery">
        <div className="section-kicker">
          <span>02 / A FEW FAVOURITE THINGS</span>
          <span className="fine-line" />
        </div>

        <div className="gallery-heading">
          <h2>
            A little collection
            <br />
            of <em>you.</em>
          </h2>

          <p>
            Some moments deserve to be kept a little closer. Here are a few of
            my favourites.
          </p>
        </div>

        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <motion.figure
              key={item.src}
              className={`gallery-card card-${index + 1}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: (index % 3) * 0.08,
                duration: 0.6,
              }}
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

      {/* LETTER */}
      <section className="letter-section section">
        <div className="letter-card">
          <span className="letter-flower">✿</span>

          <p className="eyebrow">A NOTE FOR YOU</p>

          <h2>
            Just a little
            <br />
            <em>something</em> from me.
          </h2>

          <p className="letter-teaser">
            Because some things are better said from the heart.
          </p>

          <button
            className="letter-button"
            onClick={() => setLetterOpen(!letterOpen)}
            aria-expanded={letterOpen}
          >
            {letterOpen ? "Close your letter" : "Open your letter"}
            <span>♡</span>
          </button>

          <AnimatePresence>
            {letterOpen && (
              <motion.div
                className="letter-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
              >
                <p>My dear Davee,</p>

                <p>
                  Happy birthday, beautiful. I hope this year brings you the
                  kind of happiness that stays, the kind of moments you wish
                  would last a little longer, and all the little things your
                  heart has been hoping for.
                </p>

                <p>
                  Keep being wonderfully, unapologetically you. You deserve to
                  feel celebrated today and every day.
                </p>

                <p className="letter-signoff">With love, always ♡</p>
              </motion.div>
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
