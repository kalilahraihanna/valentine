
import { useState, useRef, useEffect } from "react";
import "./App.css";

const SECRET_PIN = "051126";

const photos = [
  { src: "/images/photo1.jpg", caption: "My favorite moment ♡" },
  { src: "/images/photo2.jpg", caption: "With my favorite person" },
  { src: "/images/photo3.jpg", caption: "One of my happiest days" },
  { src: "/images/photo4.jpg", caption: "A memory to keep" },
  { src: "/images/photo5.jpg", caption: "You make me smile" },
  { src: "/images/photo6.jpg", caption: "Always you, My Love" },
];

const petals = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 3,
  duration: 3 + Math.random() * 5,
  size: 16 + Math.random() * 24,
}));

function PinScreen({ onSuccess }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const enterPin = (number) => {
    setError(false);
    if (pin.length < 6) setPin((old) => old + number);
  };

  const deletePin = () => {
    setPin((old) => old.slice(0, -1));
    setError(false);
  };

  const submitPin = () => {
    if (pin === SECRET_PIN) {
      onSuccess();
    } else {
      setError(true);
      setPin("");
    }
  };

  return (
    <main className="pin-screen">
      <div className="pin-glow" />

      <div className="pin-content">
        <div className="lock-icon">♡</div>

        <p className="eyebrow">A LITTLE SURPRISE FOR YOU</p>

        <h1>Hey, Dreeco!</h1>

        <p className="pin-description">
          Someone has prepared something special for you.
          <br />
          Enter our secret code to unlock it.
        </p>

        <div className="pin-dots">
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className={pin.length > i ? "pin-dot filled" : "pin-dot"}
            />
          ))}
        </div>

        {error && (
          <p className="pin-error">
            Oops! Wrong PIN. Try again, My Love ♡
          </p>
        )}

        <div className="keypad">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "delete", "0", "enter"].map(
            (key) => (
              <button
                key={key}
                className={`key ${key === "enter" ? "enter-key" : ""}`}
                onClick={() => {
                  if (key === "delete") deletePin();
                  else if (key === "enter") submitPin();
                  else enterPin(key);
                }}
              >
                {key === "delete" ? "⌫" : key === "enter" ? "♡" : key}
              </button>
            )
          )}
        </div>

        <p className="pin-footer">Made with love, just for you ♥</p>
      </div>
    </main>
  );
}

function RoseExplosion() {
  return (
    <div className="rose-explosion">
      <div className="rose-message">
        <span>🌹</span>
        <h2>For You, My Love!</h2>
        <p>You deserve all the flowers in the world.</p>
      </div>

      {Array.from({ length: 32 }, (_, i) => (
        <div
          key={i}
          className="explosion-rose"
          style={{
            "--angle": `${i * 11.25}deg`,
            "--distance": `${120 + Math.random() * 180}px`,
            "--delay": `${Math.random() * 0.5}s`,
          }}
        >
          🌹
        </div>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-petals">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="falling-petal"
            style={{
              left: `${petal.left}%`,
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration}s`,
              fontSize: `${petal.size}px`,
            }}
          >
            🌹
          </span>
        ))}
      </div>

      <div className="hero-content">
        <span className="hero-small">TO MY ONE AND ONLY</span>
        <div className="hero-heart">♥</div>

        <h1>
          You are my
          <br />
          favorite <span>person.</span>
        </h1>

        <p>
          In a world full of people,
          <br />
          my heart will always choose you.
        </p>

        <a href="#memories" className="explore-button">
          Explore our memories <span>↓</span>
        </a>

        <div className="hero-signature">with love, always ♡</div>
      </div>

      <div className="scroll-indicator">SCROLL TO EXPLORE ↓</div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery-section" id="memories">
      <div className="section-heading">
        <span className="section-eyebrow">A COLLECTION OF US</span>
        <h2>Our Little <span>Memories</span></h2>
        <p>
          Six little moments, but countless feelings.
          <br />
          Every memory with you is my favorite.
        </p>
      </div>

      <div className="photo-grid">
        {photos.map((photo, index) => (
          <div className="photo-card" key={photo.src}>
            <div className="photo-frame">
              <img
                src={photo.src}
                alt={`Our memory ${index + 1}`}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.parentElement.classList.add("photo-placeholder");
                }}
              />
              <span className="photo-heart">♥</span>
            </div>
            <p>{photo.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function LoveLetter() {
  return (
    <section className="letter-section" id="letter">
      <div className="letter-card">
        <span className="letter-decoration">♡</span>
        <span className="section-eyebrow">A LETTER FROM MY HEART</span>

        <h2>Dear, My Love.</h2>

        <div className="letter-divider">♥</div>

        <p>
          Hi, Dreeco.
          <br /><br />
          I just want you to know how grateful I am to have you in my life.
          Thank you for every little thing you do, for every laugh,
          every smile, and every beautiful moment we share.
          <br /><br />
          Maybe I can't give you the whole world,
          but I promise to keep giving you my love,
          my attention, and my best efforts.
          <br /><br />
          I hope we keep making memories together,
          growing together, and choosing each other
          over and over again.
          <br /><br />
          I love you so, so much.
          More than these words could ever explain.
        </p>

        <div className="letter-signature">
          Forever yours,
          <br />
          <span>My Love ♡</span>
        </div>

        <div className="letter-bottom">✿ · ♥ · ✿</div>
      </div>
    </section>
  );
}

function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleUnlock = async () => {
    setUnlocked(true);
    setShowExplosion(true);

    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setMusicPlaying(true);
      } catch (error) {
        console.log("Music needs manual playback:", error);
      }
    }

    setTimeout(() => {
      setShowExplosion(false);
    }, 2800);
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setMusicPlaying(false);
    audio.addEventListener("ended", handleEnded);

    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  if (!unlocked) {
    return (
      <PinScreen onSuccess={handleUnlock} />
    );
  }

  return (
    <div className="website">
      <audio
        ref={audioRef}
        src="/music/bimbang.mp3"
        loop
        preload="auto"
      />

      {showExplosion && <RoseExplosion />}

      <nav className="navbar">
        <a href="#home" className="nav-logo"> <span>♥</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#memories">Memories</a>
          <a href="#letter">Love Letter</a>
        </div>
        <button className="music-button" onClick={toggleMusic}>
          {musicPlaying ? "♫ Music On" : "♫ Play Music"}
        </button>
      </nav>

      <Hero />
      <Gallery />
      <LoveLetter />

      <footer className="footer">
        <div>♥</div>
        <h2>Always and forever.</h2>
        <p>Made with all my love, for Dreeco.</p>
        <span>© Just the two of us · 2026</span>
      </footer>

      <button className="floating-music" onClick={toggleMusic}>
        {musicPlaying ? "♫" : "♪"}
      </button>
    </div>
  );
}

export default App;
