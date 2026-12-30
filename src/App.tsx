import { useState, useEffect, useRef, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const rooms = [
  [
    "bath",
    "Walk-in shower",
    "Travertine tones",
    "A wide stone pattern carries across the shower wall. Matching the niche to the grout lines keeps the shelf from breaking up the pattern.",
  ],
  [
    "kitchen",
    "Kitchen backsplash",
    "Olive glaze",
    "Small glazed tiles catch the changing light above the counter. A muted grout lets the variation in the green glaze stand out.",
  ],
  [
    "entry",
    "Entryway floor",
    "Terracotta herringbone",
    "A herringbone layout draws the eye down the hall. Centering the pattern on the doorway balances the cuts along both walls.",
  ],
];
const services = [
  [
    "Bathrooms & showers",
    "We plan the slope, waterproofing and tile layout together, including the cuts around your drain, bench and recessed shelves.",
  ],
  [
    "Kitchen backsplashes",
    "We lay out the pattern around outlets, windows and cabinets, then finish exposed edges with matching trim or a metal profile.",
  ],
  [
    "Tile flooring",
    "We check the subfloor, plan the transitions to adjoining rooms and set tile for kitchens, mudrooms, entries and baths.",
  ],
  [
    "Custom mosaics",
    "We dry-fit borders, inlays and patterned sheets before setting them so the joints line up across the entire design.",
  ],
];
const image = (i: number) => import.meta.env.BASE_URL + rooms[i][0] + ".webp";
const email = "info@stoltzfustile.com";
const base = import.meta.env.BASE_URL;
const pages = ["Home", "About", "Gallery", "Services", "Contact"];
const estimate = "Request an estimate";

function Links({ onFollow }: { onFollow?: () => void }) {
  return pages.map((name) => (
    <a href={"#" + name.toLowerCase()} key={name} onClick={onFollow}>
      <span data-text={name}>{name}</span>
    </a>
  ));
}

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("tile-theme") === "dark";
    } catch {
      return false;
    }
  });
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("tile-theme", dark ? "dark" : "light");
    } catch {
      /* Private browsing */
    }
  }, [dark]);
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a
        className="mark"
        href="#home"
        aria-label="Stoltzfus Tile home"
        onClick={() => setOpen(false)}
      >
        <svg
          viewBox="0 0 54 34"
          width="52"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.55"
          aria-hidden="true"
        >
          <path d="M2 17 18 1l16 16-16 16ZM20 17 36 1l16 16-16 16ZM2 17h18m14 0h18" />
        </svg>
      </a>
      <button
        className="menu"
        ref={menu}
        aria-label="Navigation"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="links" aria-label="Main" className={open ? "open" : ""}>
        <Links onFollow={() => setOpen(false)} />
      </nav>
      <button
        className="switch"
        role="switch"
        aria-label="Dark mode"
        aria-checked={dark}
        onClick={() => setDark(!dark)}
      />
    </header>
  );
}

function Letters({ text }: { text: string }) {
  return (
    <span className="line">
      {Array.from(text, (ch, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function Title({ first, second }: { first: string; second: string }) {
  return (
    <h2 data-reveal aria-label={first + " " + second}>
      <Letters text={first} /> <Letters text={second} />
    </h2>
  );
}

function Hero() {
  return (
    <section id="home">
      <img
        className="cover"
        src={base + "hero.webp"}
        fetchPriority="high"
        alt=""
      />
      <Header />
      <div className="intro">
        <h1 aria-label="Stoltzfus Tile">
          <Letters text="Stoltzfus" /> <Letters text="Tile" />
        </h1>
        <p>
          Custom tile installation for kitchens,
          <br /> <span>bathrooms and floors.</span>
        </p>
      </div>
      <a className="circle" href="#contact">
        <ArrowUpRight size={16} />
        Request an
        <br />
        estimate
      </a>
      <small className="county">Lancaster County, PA</small>
    </section>
  );
}

// Each line drawing shows the joint layout of its corresponding tile.
function Pattern({ index }: { index: number }) {
  return (
    <svg
      className="pattern"
      viewBox="0 0 96 96"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={"joint" + index}
          patternUnits="userSpaceOnUse"
          width={index === 1 ? 24 : 48}
          height={index === 2 ? 48 : 24}
          patternTransform={index === 2 ? "rotate(45 48 48)" : undefined}
        >
          <path
            d={
              [
                "M0 0H48M0 0V24",
                "M0 0H24M0 0V24",
                "M0 0H24V12H0ZM12 12H36V24H12ZM24 24H48V36H24ZM36 36H60V48H36ZM-12 36H12V48H-12ZM36 0H48V24H36ZM0 12H12V36H0ZM12 24H24V48H12ZM24 36H36V60H24ZM24 -12H36V12H24Z",
              ][index]
            }
            strokeWidth="2"
          />
        </pattern>
      </defs>
      <rect x="1" y="1" width="94" height="94" fill={`url(#joint${index})`} />
    </svg>
  );
}

function About({ show }: { show: (i: number) => void }) {
  return (
    <section id="about">
      <div className="story">
        <Title first="It starts with" second="the first cut." />
        <div>
          <p>
            Where a pattern begins determines how it ends. Before we set a
            single tile, we work out where the grout lines will meet your
            windows, corners and doorways.
          </p>
          <p>
            We install tile in homes across Lancaster County, from Lancaster
            City and Lititz to Ephrata and Strasburg.
          </p>
        </div>
      </div>
      <div className="diagram">
        <small>About Stoltzfus Tile</small>
        <div className="tiles" data-reveal>
          {rooms.map(([id, name], i) => (
            <button key={id} onClick={() => show(i)}>
              <Pattern index={i} />
              <small>{name}</small>
              <span>0{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
      <a className="explore" href="#gallery">
        Explore <ArrowDown size={18} />
      </a>
    </section>
  );
}

function Services() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <section id="services">
      <div className="heading">
        <Title first="What we" second="install" />
        <small>Services</small>
      </div>
      {services.map(([name, text], i) => (
        <button
          key={name}
          className="service"
          data-reveal
          aria-expanded={expanded === i}
          data-preview={expanded === null && hovered === i}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovered(i);
          }}
          onPointerLeave={() => setHovered(null)}
          aria-controls={"preview" + i}
          onClick={() => {
            setHovered(null);
            setExpanded(expanded === i ? null : i);
          }}
        >
          <small>0{i + 1}</small>
          <span className="service-name">{name}</span>
          <ArrowUpRight />
          <span className="description">{text}</span>
          <span className="preview" id={"preview" + i}>
            <img
              loading="lazy"
              alt=""
              src={i === 3 ? base + "mosaic.webp" : image(i)}
            />
          </span>
        </button>
      ))}
    </section>
  );
}

function Contact() {
  return (
    <>
      <section id="contact">
        <img
          loading="lazy"
          className="cover"
          alt=""
          src={base + "samples.webp"}
        />
        <Title first="Tell us about" second="your project." />
        <a
          className="circle"
          href={"mailto:" + email + "?subject=Tile%20estimate"}
        >
          <ArrowUpRight size={16} />
          Request an
          <br />
          estimate
        </a>
      </section>
      <footer>
        <div className="footer-info">
          <div>
            <p>
              For an estimate, email your town, a few photos of the space and
              any measurements you have.
            </p>
            <a
              className="estimate"
              href={"mailto:" + email + "?subject=Tile%20estimate"}
            >
              {estimate}
              <ArrowUpRight size={22} />
            </a>
          </div>
          <nav aria-label="Footer">
            <Links />
          </nav>
          <div>
            <a href={"mailto:" + email}>{email}</a>
            <p>Lancaster County, Pennsylvania</p>
          </div>
        </div>
        <div className="legal">
          <small>© Stoltzfus Tile</small>
          <a href="#home">Back to top ↑</a>
        </div>
        <div className="wordmark" aria-hidden="true" data-reveal>
          <Letters text="Stoltzfus" />
        </div>
      </footer>
    </>
  );
}

export default function App() {
  const [idea, setIdea] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  function show(index: number) {
    setIdea(index);
    dialog.current?.showModal();
  }
  function move(delta: number) {
    setIdea((i) => (i + delta + rooms.length) % rooms.length);
  }
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add("visible");
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.06 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <main>
        <Hero />
        <About show={show} />
        <section id="gallery">
          <div className="heading">
            <Title first="Tile" second="inspiration" />
            <small>Gallery</small>
          </div>
          <div className="gallery">
            {rooms.map(([id, name, finish], i) => (
              <button key={id} data-reveal onClick={() => show(i)}>
                <span className="frame">
                  <img loading="lazy" src={image(i)} alt="" />
                </span>
                <span className="caption">
                  {name}
                  <ArrowUpRight />
                </span>
                <small>{finish}</small>
              </button>
            ))}
            <a className="circle" href="#contact">
              <ArrowUpRight size={16} />
              Request an
              <br />
              estimate
            </a>
          </div>
        </section>
        <Services />
      </main>
      <Contact />
      <dialog
        ref={dialog}
        aria-label="Tile inspiration"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div>
          <button
            className="close"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <img key={idea} alt={rooms[idea][2]} src={image(idea)} />
          <div className="detail" aria-live="polite">
            <small>0{idea + 1} / 03</small>
            <h3>{rooms[idea][1]}</h3>
            <p>{rooms[idea][3]}</p>
          </div>
          <div className="arrows">
            <button aria-label="Previous image" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next image" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
