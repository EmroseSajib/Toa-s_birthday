"use client";

import { birthdayContent, memories } from "@/data/birthday-content";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookHeart,
  BookOpen,
  Check,
  Flower2,
  Heart,
  Mail,
  Pause,
  Play,
  Stethoscope,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function SectionIntro({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      className="section-intro"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
    >
      <span className="eyebrow">
        <span />
        {kicker}
        <span />
      </span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </motion.div>
  );
}

function FlowerMark({ className = "" }: { className?: string }) {
  return (
    <Flower2
      aria-hidden="true"
      className={`flower-mark ${className}`}
      strokeWidth={1}
    />
  );
}

function Welcome({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.section
      className="welcome-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.7 } }}
      aria-label="Birthday welcome"
    >
      <div className="welcome-grain" />
      <FlowerMark className="welcome-flower flower-one" />
      <FlowerMark className="welcome-flower flower-two" />
      <span className="welcome-small">
        A little something, made just for you
      </span>
      <motion.div
        className="envelope-wrap"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.8 }}
      >
        <div className="envelope-art">
          <Mail aria-hidden="true" />
          <span className="seal">
            <Heart fill="currentColor" />
          </span>
        </div>
        <span className="tiny-sparkle sparkle-a">✳</span>
        <span className="tiny-sparkle sparkle-b">✳</span>
      </motion.div>
      <motion.p
        className="script greeting"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        For my dear Toa
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75 }}
      >
        Happy Birthday,
        <br />
        <em>My Dear Toa</em>
        <span className="title-heart"> ♥</span>
      </motion.h1>
      <p className="welcome-copy">
        Today, I made a little world just for you.
        <br />A collection of wishes, memories and words from my heart.
      </p>
      <button className="button button-rose welcome-button" onClick={onOpen}>
        Open Your Surprise <Mail size={17} strokeWidth={1.6} />
      </button>
      <span className="welcome-footnote">
        Made with love, exclusively for you
      </span>
    </motion.section>
  );
}

function BirthdaySection({ onNext }: { onNext: () => void }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wished, setWished] = useState(false);
  return (
    <section className="birthday-section section-pad" id="birthday">
      <div className="birthday-glow" />
      <div className="birthday-copy">
        <span className="eyebrow">
          <span />
          THE DAY WE CELEBRATE YOU
          <span />
        </span>
        <h2>
          Today is all
          <br />
          <em>about you.</em>
        </h2>
        <p className="body-copy preserve-lines">
          {birthdayContent.birthdayNote}
        </p>
        <button className="button button-rose" onClick={onNext}>
          Let&apos;s make a wish <ArrowDown size={16} />
        </button>
      </div>
      <div className="cake-stage" aria-label="Interactive birthday cake">
        <div className="cake-caption script">A wish, just for you</div>
        <div className={`cake-illustration ${candlesLit ? "" : "candles-out"}`}>
          <div
            className="candle-row"
            aria-label={
              candlesLit ? "Candles are glowing" : "Candles blown out"
            }
          >
            {[0, 1, 2].map((candle) => (
              <button
                key={candle}
                aria-label={
                  candlesLit
                    ? `Blow out candle ${candle + 1}`
                    : `Light candle ${candle + 1}`
                }
                className={`candle candle-${candle + 1}`}
                onClick={() => {
                  setCandlesLit(!candlesLit);
                  if (candlesLit) setWished(true);
                }}
              >
                <span className="flame" />
                <span className="wick" />
              </button>
            ))}
          </div>
          <div className="cake-top">
            <span className="icing-drip" />
          </div>
          <div className="cake-body">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="cake-plate" />
        </div>
        <button
          className="wish-button"
          onClick={() => {
            setCandlesLit(false);
            setWished(true);
          }}
        >
          {candlesLit
            ? "Tap a candle to make a wish"
            : "Light the candles again"}
        </button>
        <AnimatePresence>
          {wished && (
            <motion.p
              className="wish-reveal script"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {candlesLit
                ? "Your wish is on its way."
                : "May all your wishes find their way to you."}{" "}
              <Heart size={14} fill="currentColor" />
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="story-section section-pad" id="story">
      <SectionIntro
        kicker="A DATE I HOLD CLOSE"
        title="Some dates stay special"
        subtitle="A small note about a day that means something to me."
      />
      <motion.div
        className="timeline-card"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="timeline-date">
          <span>THE DAY OUR PATHS CROSSED</span>
          <strong>16</strong>
          <b>November</b>
          <small>2024</small>
        </div>
        <div className="timeline-line">
          <span />
        </div>
        <div className="timeline-message">
          <Heart size={20} strokeWidth={1.2} />
          <p className="body-copy preserve-lines">
            {birthdayContent.storyNote}
          </p>
        </div>
        <FlowerMark className="timeline-flower" />
      </motion.div>
    </section>
  );
}

function QualitiesSection() {
  const icons = ["✿", "♡", "❋", "✦", "❀", "☼"];
  return (
    <section className="qualities-section section-pad" id="qualities">
      <SectionIntro
        kicker="A FEW THINGS I ADMIRE"
        title="What makes you, you"
        subtitle="There are so many little reasons to celebrate the person you are."
      />
      <div className="qualities-grid">
        {birthdayContent.qualities.map((item, index) => (
          <motion.article
            key={item.title}
            className="quality-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.07 }}
          >
            <span className="quality-symbol" aria-hidden="true">
              {icons[index]}
            </span>
            <span className="quality-number">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.note}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function DoctorSection() {
  return (
    <section className="doctor-section section-pad" id="doctor">
      <div className="doctor-paper">
        <div className="doctor-art" aria-hidden="true">
          <div className="medical-ring">
            <Stethoscope size={71} strokeWidth={1} />
          </div>
          <span className="medical-cross">+</span>
          <span className="book-stack">
            <BookOpen size={28} strokeWidth={1.1} />
          </span>
          <span className="doctor-spark">✳</span>
        </div>
        <div className="doctor-copy">
          <span className="eyebrow">
            <span />A NOTE FOR YOUR JOURNEY
            <span />
          </span>
          <h2>
            To my future
            <br />
            <em>doctor, Toa.</em>
          </h2>
          <p className="doctor-meta">
            {birthdayContent.college} <span /> {birthdayContent.academicLevel}
          </p>
          <p className="body-copy preserve-lines">
            {birthdayContent.doctorNote}
          </p>
          <div className="doctor-signoff script">
            I&apos;m so proud of you <Heart size={15} />
          </div>
        </div>
        <div className="doctor-stamp">
          WITH
          <br />
          ADMIRATION
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null);
  const next = (delta: number) =>
    setSelected((current) =>
      current === null
        ? null
        : (current + delta + memories.length) % memories.length,
    );
  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") next(1);
      if (event.key === "ArrowLeft") next(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);
  return (
    <section className="memories-section section-pad" id="memories">
      <SectionIntro
        kicker="KEPT CLOSE, ALWAYS"
        title="Little moments, beautiful memories"
        subtitle="Some moments deserve a special place, simply because they mean something to us."
      />
      <div className="memory-grid">
        {memories.map((memory, index) => (
          <motion.button
            type="button"
            className={`polaroid polaroid-${index + 1}`}
            key={memory.caption}
            onClick={() => setSelected(index)}
            aria-label={`Open photo ${index + 1}: ${memory.caption}`}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.06 }}
          >
            <span className="photo-placeholder">
              <img
                src={memory.image}
                alt={memory.caption}
                className="memory-photo"
              />
              <span className="photo-number">0{index + 1}</span>
            </span>

            <span className="polaroid-caption">{memory.caption}</span>
          </motion.button>
        ))}
      </div>
      <p className="gallery-note">
        <Heart size={13} /> Replace these frames with your favorite photographs
        whenever you&apos;re ready.
      </p>
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Memory photo preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelected(null)}
              aria-label="Close photo viewer"
            >
              <X />
            </button>
            <button
              className="lightbox-arrow lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                next(-1);
              }}
              aria-label="Previous photo"
            >
              <ArrowLeft />
            </button>
            <div
              className="lightbox-frame"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="photo-placeholder lightbox-placeholder">
                <FlowerMark />
                <span className="photo-instruction">Your photo goes here</span>
              </div>
              <p>{memories[selected].caption}</p>
              <small>
                {String(selected + 1).padStart(2, "0")} /{" "}
                {String(memories.length).padStart(2, "0")}
              </small>
            </div>
            <button
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                next(1);
              }}
              aria-label="Next photo"
            >
              <ArrowRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function LetterSection() {
  const [opened, setOpened] = useState(false);
  return (
    <section className="letter-section section-pad" id="letter">
      <SectionIntro
        kicker="THE WORDS THAT MATTER MOST"
        title="A letter from my heart"
        subtitle="A few honest words, offered with care."
      />
      <div className="letter-wrap">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed"
              className="sealed-letter"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
            >
              <div className="envelope-large">
                <div className="envelope-flap" />
                <div className="envelope-seal">
                  <Heart fill="currentColor" size={21} />
                </div>
                <span className="envelope-address script">For Toa</span>
              </div>
              <p className="script letter-teaser">
                There&apos;s something I want to say.
              </p>
              <button
                className="button button-rose"
                onClick={() => setOpened(true)}
              >
                Open My Letter <Mail size={16} />
              </button>
            </motion.div>
          ) : (
            <motion.article
              className="letter-paper"
              key="open"
              initial={{ opacity: 0, rotateX: -8, y: 16 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="paper-topline">
                <span>A LETTER FOR YOU</span>
                <Heart size={16} />
              </div>
              <div className="letter-text preserve-lines">
                {birthdayContent.letter}
              </div>
              <button className="letter-close" onClick={() => setOpened(false)}>
                <Mail size={14} /> Fold the letter
              </button>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function DuasSection() {
  return (
    <section className="duas-section section-pad" id="duas">
      <div className="night-sky" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <SectionIntro
        kicker="A PRAYER FOR YOUR YEAR AHEAD"
        title="Some wishes from my heart"
      />
      <motion.div
        className="dua-content"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <span className="dua-ornament">✳</span>
        <p className="dua-text preserve-lines">{birthdayContent.duas}</p>
        <span className="dua-divider">
          <span />♥<span />
        </span>
        <p className="dua-signoff script">With all my duas for you</p>
      </motion.div>
    </section>
  );
}

function ClosingSection() {
  const [hugged, setHugged] = useState(false);
  const reduceMotion = useReducedMotion();
  return (
    <section className="closing-section section-pad" id="final">
      <FlowerMark className="closing-flower closing-flower-a" />
      <FlowerMark className="closing-flower closing-flower-b" />
      <span className="eyebrow">
        <span />A LITTLE MORE FROM ME
        <span />
      </span>
      <h2>
        One more thing,
        <br />
        <em>Toa...</em> <span>♥</span>
      </h2>
      <p className="closing-copy preserve-lines">{birthdayContent.closing}</p>
      <button
        className="button button-rose hug-button"
        onClick={() => setHugged(true)}
      >
        {hugged ? "A hug, sent with love" : "Send You a Virtual Hug"}{" "}
        {hugged ? <Check size={17} /> : <Heart size={16} />}
      </button>
      <AnimatePresence>
        {hugged && (
          <motion.div
            className="hug-reveal"
            initial={{ opacity: 0, scale: 0.75, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
          >
            <motion.span
              className="hug-heart"
              aria-hidden="true"
              animate={
                reduceMotion
                  ? {}
                  : { scale: [1, 1.14, 1], rotate: [0, -5, 5, 0] }
              }
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              ♥
            </motion.span>
            <p className="script">Sending you the warmest birthday hug.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="closing-footer">
        <span />
        Made with love, just for Toa
        <span />
      </div>
    </section>
  );
}

function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const audioRef = (element: HTMLAudioElement | null) => {
    if (element) element.volume = muted ? 0 : 0.42;
  };
  const toggle = async () => {
    const audio = document.getElementById(
      "birthday-audio",
    ) as HTMLAudioElement | null;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
      setUnavailable(false);
    } catch {
      setUnavailable(true);
      setPlaying(false);
    }
  };
  return (
    <div className="music-player">
      <audio
        id="birthday-audio"
        ref={audioRef}
        src={birthdayContent.music.audioPath}
        loop
        preload="none"
        onEnded={() => setPlaying(false)}
        onError={() => {
          if (playing) {
            setPlaying(false);
            setUnavailable(true);
          }
        }}
      />
      <button
        className="music-play"
        onClick={toggle}
        aria-label={playing ? "Pause birthday music" : "Play birthday music"}
      >
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>
      <div
        className={`music-bars ${playing ? "is-playing" : ""}`}
        aria-hidden="true"
      >
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className="music-title">
        {unavailable ? "Add your song" : birthdayContent.music.title}
      </span>
      <button
        className="music-mute"
        onClick={() => {
          setMuted(!muted);
          const audio = document.getElementById(
            "birthday-audio",
          ) as HTMLAudioElement | null;
          if (audio) audio.muted = !muted;
        }}
        aria-label={muted ? "Unmute music" : "Mute music"}
      >
        {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>
    </div>
  );
}

export default function BirthdayExperience() {
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const onScroll = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(range > 0 ? window.scrollY / range : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const openExperience = () => {
    setStarted(true);
    window.setTimeout(
      () =>
        document
          .getElementById("birthday")
          ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }),
      250,
    );
  };
  const scrollTo = (id: string) =>
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  return (
    <main className="birthday-site">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
      />
      <AnimatePresence>
        {!started && <Welcome onOpen={openExperience} />}
      </AnimatePresence>
      {started && (
        <>
          <nav className="journey-nav" aria-label="Birthday journey">
            <a
              href="#birthday"
              className="nav-monogram"
              aria-label="Back to birthday section"
            >
              T<span>♥</span>
            </a>
            <div>
              <button onClick={() => scrollTo("story")}>Our date</button>
              <button onClick={() => scrollTo("memories")}>Memories</button>
              <button onClick={() => scrollTo("letter")}>My letter</button>
            </div>
            <span className="nav-edition">A LITTLE BIRTHDAY EDITION</span>
          </nav>
          <motion.div
            className="experience-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <BirthdaySection onNext={() => scrollTo("story")} />
            <StorySection />
            <QualitiesSection />
            <DoctorSection />
            <GallerySection />
            <LetterSection />
            <DuasSection />
            <ClosingSection />
          </motion.div>
          <MusicPlayer />
        </>
      )}
      <span className="screen-reader-only">
        <BookHeart /> A birthday letter and celebration for{" "}
        {birthdayContent.name}
      </span>
    </main>
  );
}
