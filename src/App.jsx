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
    src: "/memories/memories-01.png",
    alt: "A quiet, candid moment together",
    note: "The little moments I keep close",
  },
  {
    src: "/memories/memories-02.jpg",
    alt: "A day out together",
    note: "A day worth remembering",
  },
  {
    src: "/memories/memories-03.jpg",
    alt: "A photograph together in white outfits",
    note: "Us, being us",
  },
  {
    src: "/memories/memories-04.jpg",
    alt: "A beachside memory together",
    note: "A little sunshine, a lot of us",
  },
  {
    src: "/memories/memories-05.jpg",
    alt: "A playful moment together",
    note: "Never a dull moment",
  },
  {
    src: "/memories/memories-06.jpg",
    alt: "A dressed-up evening together",
    note: "All dressed up",
  },
  {
    src: "/memories/memories-08.jpg",
    alt: "A day spent exploring together",
    note: "Another little adventure",
  },
  {
    src: "/memories/memories-09.jpg",
    alt: "A relaxed moment together beside a car",
    note: "Another day, another memory",
  },
  {
    src: "/memories/memories-10.png",
    alt: "A special graduation memory together",
    note: "A moment to be proud of",
  },
  {
    src: "/memories/memories-11.png",
    alt: "A dressed-up photograph together",
    note: "A lovely day together",
  },
  {
    src: "/memories/memories-12.jpg",
    alt: "A little café date together",
    note: "Our little coffee moments",
  },
  {
    src: "/memories/memories-13.jpg",
    alt: "A close selfie together",
    note: "Just the two of us",
  },
  {
    src: "/memories/memories-14.jpg",
    alt: "Another candid selfie together",
    note: "A favourite kind of company",
  },
  {
    src: "/memories/memories-15.png",
    alt: "Another graduation-day photograph together",
    note: "One for the memories",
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
      loading="eager"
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
      note: "A little glamour",
    },
    {
      src: "/gallery/davee-gallery-04.jpg",
      alt: "Daveena enjoying a day out",
      note: "Effortlessly lovely",
    },
    {
      src: "/gallery/davee-hero-02.png",
      alt: "Daveena in a floral dress in the garden",
      note: "A favourite view",
    },
    {
      src: "/gallery/davee-gallery-06.png",
      alt: "Daveena in a patterned outfit",
      note: "Beautiful in every moment",
    },
    {
      src: "/gallery/davee-letter-portrait.webp",
      alt: "Daveena in a red dress",
      note: "A little elegance",
    },
    {
      src: "/gallery/davee-gallery-11.jpg",
      alt: "Daveena in a dark outfit",
      note: "A moment to remember",
    },
    {
      src: "/gallery/davee-gallery-09.jpg",
      alt: "Daveena in a red outfit",
      note: "A little sunshine",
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

function MemoryBook({ memories }) {
  // Each spread contains two photographs. The turning leaf carries the
  // outgoing page on its front and the next photograph on its reverse.
  const [spread, setSpread] = useState(0);
  const [turn, setTurn] = useState(0);
  const [turning, setTurning] = useState(false);
  const [turningItem, setTurningItem] = useState(null);
  const [turningBackItem, setTurningBackItem] = useState(null);
  const [turningBackIndex, setTurningBackIndex] = useState(0);
  const [pendingSpread, setPendingSpread] = useState(null);
  const total = memories.length;
  const spreadCount = Math.ceil(total / 2);
  const leftIndex = (spread * 2) % total;
  const rightIndex = Math.min(leftIndex + 1, total - 1);
  const left = memories[leftIndex];
  const right = memories[rightIndex];

  // While turning forward, keep the old left page in place and put the
  // destination's right page underneath. The reverse of the moving leaf is
  // the destination's left page. This prevents the new left image appearing
  // before the paper has physically crossed the spine.
  // Forward: the next spread's right page sits underneath the turning leaf.
  // Backward: the previous spread's left page is revealed underneath, while
  // the current right page stays in place until the leaf lands on it.
  const visibleLeft =
    turning && turn < 0 && pendingSpread !== null
      ? memories[pendingSpread * 2]
      : left;
  const visibleLeftIndex =
    turning && turn < 0 && pendingSpread !== null
      ? pendingSpread * 2
      : leftIndex;

  const visibleRight =
    turning && turn > 0 && pendingSpread !== null
      ? memories[Math.min(pendingSpread * 2 + 1, total - 1)]
      : right;
  const visibleRightIndex =
    turning && turn > 0 && pendingSpread !== null
      ? Math.min(pendingSpread * 2 + 1, total - 1)
      : rightIndex;

  const changePage = (direction) => {
    if (turning || spreadCount < 2) return;
    const destination = (spread + direction + spreadCount) % spreadCount;
    const destinationLeft = destination * 2;
    const destinationRight = Math.min(destinationLeft + 1, total - 1);

    setTurningItem(direction > 0 ? right : left);
    const reverseIndex = direction > 0 ? destinationLeft : destinationRight;
    setTurningBackItem(memories[reverseIndex]);
    setTurningBackIndex(reverseIndex);
    setPendingSpread(destination);
    setTurn(direction);
    setTurning(true);
  };

  const PageContent = ({ item, number }) => (
    <>
      <span className="memory-page-number">
        {String(number + 1).padStart(2, "0")}
      </span>
      <div className="memory-book-photo">
        <Photo src={item.src} alt={item.alt} />
      </div>
      <figcaption>{item.note}</figcaption>
    </>
  );

  return (
    <div className="memory-book-wrap">
      <div
        className="memory-book"
        aria-label={`Memory book, spread ${spread + 1} of ${spreadCount}`}
      >
        <div className="memory-book-spread">
          <figure className="memory-book-page memory-book-page--left">
            <PageContent item={visibleLeft} number={visibleLeftIndex} />
          </figure>
          <figure className="memory-book-page memory-book-page--right">
            <PageContent item={visibleRight} number={visibleRightIndex} />
          </figure>
          {turning && turningItem && turningBackItem && (
            <motion.figure
              key={`${spread}-${turn}`}
              className={`memory-book-leaf ${turn < 0 ? "is-turning-back" : ""}`}
              initial={{ rotateY: 0 }}
              animate={{ rotateY: turn > 0 ? -180 : 180 }}
              transition={{ duration: 0.82, ease: [0.45, 0.05, 0.2, 1] }}
              onAnimationComplete={() => {
                setSpread(pendingSpread);
                setTurning(false);
                setTurningItem(null);
                setTurningBackItem(null);
                setPendingSpread(null);
              }}
              style={{
                transformOrigin: turn > 0 ? "left center" : "right center",
                transformPerspective: 2200,
              }}
            >
              <div className="memory-book-leaf-front">
                <PageContent
                  item={turningItem}
                  number={turn > 0 ? rightIndex : leftIndex}
                />
              </div>
              <div className="memory-book-leaf-back">
                <PageContent item={turningBackItem} number={turningBackIndex} />
              </div>
            </motion.figure>
          )}
        </div>
      </div>
      <div className="memory-book-controls">
        <button
          type="button"
          onClick={() => changePage(-1)}
          aria-label="Turn to previous spread"
          disabled={turning}
        >
          ←
        </button>
        <div
          className="memory-book-progress"
          aria-label={`Spread ${spread + 1} of ${spreadCount}`}
        >
          {Array.from({ length: spreadCount }, (_, index) => (
            <button
              type="button"
              key={index}
              className={index === spread ? "is-active" : ""}
              onClick={() => {
                if (!turning) setSpread(index);
              }}
              aria-label={`Go to spread ${index + 1}`}
            />
          ))}
        </div>
        <span className="memory-book-count">
          {String(leftIndex + 1).padStart(2, "0")}–
          {String(Math.min(leftIndex + 2, total)).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => changePage(1)}
          aria-label="Turn to next spread"
          disabled={turning}
        >
          →
        </button>
      </div>
      <p className="memory-book-hint">A few pages from our little story</p>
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
                Today is a day to celebrate you — your laugh, your kindness, and
                all the things that make you, you.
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

        <MemoryBook memories={memories} />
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

              {/* <p className="eyebrow">A LITTLE SOMETHING FROM ME</p> */}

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
                    <p>My love,</p>

                    <p>Happy birthday, beautiful. ❤️</p>

                    <p>
                      I hope you know just how special you are, not only today,
                      but in all the little moments in between. I hope this new
                      year of your life brings you endless reasons to smile,
                      quiet moments of happiness, dreams that slowly find their
                      way to you, and memories you'll wish you could relive over
                      and over again.
                    </p>

                    <p>
                      I hope you never lose the little things that make you you
                      - your smile, your kindness, and the way you make even
                      ordinary moments feel a little more special.
                    </p>

                    <p>
                      And whenever life gets difficult, I hope you remember how
                      loved, appreciated and deserving of happiness you are. You
                      deserve all the beautiful things life has to offer.
                    </p>

                    <p>
                      Here's to more smiles, more adventures, more little
                      moments, and a year that's as lovely as you are.
                    </p>

                    <p>
                      Keep being the lovely soul you are. I hope life always
                      gives you reasons to smile, and reminds you just how
                      special you are — today and every day. ♡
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
          May you find happiness in the little things, courage in the big
          moments, and countless reasons to smile along the way. You deserve a
          beautiful year, My Love.
        </p>

        <div className="closing-heart" aria-hidden="true">
          ♡
        </div>

        <p className="closing-signoff">
          And this is just another little reminder of how special you are.
        </p>

        <span className="closing-date">
          JANUARY 01, 2027 · A BRAND NEW CHAPTER
        </span>

        <button
          className="closing-revisit"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="closing-revisit-arrow" aria-hidden="true">
            ↗
          </span>
          Relive your little birthday story
        </button>
      </section>

      <footer>
        <span>MADE ESPECIALLY FOR DAVEE</span>
        <span>WITH LOVE, ALWAYS ♡</span>
      </footer>
    </main>
  );
}

export default App;
