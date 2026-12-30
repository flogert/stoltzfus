import React, { useState } from "react";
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

function Mark() {
  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 48 48"
      fill="currentColor"
      aria-hidden="true"
    >
      {[0, 90, 180, 270].map((a) => (
        <path
          key={a}
          transform={`rotate(${a} 24 24)`}
          d="M2 2H22V22L2 2ZM2 6L18 22H2Z"
        />
      ))}
    </svg>
  );
}

export default function App() {
  const [index, select] = useState(0);
  const [open, toggle] = useState(false);
  const [idea, show] = useState(0);
  const dialog = React.useRef<HTMLDialogElement>(null);
  return (
    <>
      <main>
        <section
          id="home"
          onKeyDown={(e) => {
            if (e.key === "Escape") toggle(false);
          }}
        >
          {rooms.map(([id], i) => (
            <img
              key={id}
              className={index === i ? "scene active" : "scene"}
              alt=""
              src={image(i)}
              fetchPriority={i === 0 ? "high" : "low"}
            />
          ))}
          <header>
            <a
              href="#home"
              aria-label="Stoltzfus Tile home"
              onClick={() => toggle(false)}
            >
              <Mark />
            </a>
            <nav className={open ? "open" : ""}>
              {["Home", "About", "Gallery", "Services", "Contact"].map(
                (name) => (
                  <a
                    key={name}
                    href={"#" + name.toLowerCase()}
                    onClick={() => toggle(false)}
                  >
                    {name}
                  </a>
                ),
              )}
            </nav>
            <a className="cta" href="#contact" onClick={() => toggle(false)}>
              Request an estimate <ArrowUpRight />
            </a>
            <button
              className="menu"
              aria-expanded={open}
              aria-label="Navigation"
              onClick={() => toggle(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </header>
          <div className="intro">
            <small>Lancaster County, PA</small>
            <h1>
              Stoltzfus
              <br />
              <em>Tile</em>
            </h1>
            <p>
              Custom tile installation for kitchens,
              <br /> bathrooms and floors.
            </p>
          </div>
          <div className="controls">
            <a href="#about">
              <ArrowDown size={18} /> Explore
            </a>
            <span aria-live="polite">{rooms[index][1]}</span>
            <small>0{index + 1}　/　03</small>
            <button
              aria-label="Previous image"
              onClick={() => select((index + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next image"
              onClick={() => select((index + 1) % 3)}
            >
              <ArrowRight />
            </button>
          </div>
        </section>
        <section id="about" className="block">
          <small>About Stoltzfus Tile</small>
          <div>
            <h2>
              It starts with the <em>first cut.</em>
            </h2>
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
        </section>
        <section id="gallery">
          <small>Gallery</small>
          <h2>
            Tile <em>inspiration</em>
          </h2>
          <div className="grid">
            {rooms.map(([id, name, finish], i) => (
              <button
                key={id}
                onClick={() => {
                  show(i);
                  dialog.current?.showModal();
                }}
              >
                <div>
                  <img src={image(i)} alt={finish} />
                </div>
                <b>
                  {name}
                  <ArrowUpRight />
                </b>
                {finish}
              </button>
            ))}
          </div>
          <dialog ref={dialog} aria-label="Tile inspiration">
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
            <img alt={rooms[idea][2]} src={image(idea)} />
            <b>{rooms[idea][1]}</b>
            <p>{rooms[idea][3]}</p>
          </dialog>
        </section>
        <section id="services" className="block">
          <small>Services</small>
          <div>
            <h2>
              What we <em>install</em>
            </h2>
            {services.map(([name, detail], i) => (
              <details key={name}>
                <summary>
                  <small>0{i + 1}</small>
                  {name}
                </summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact">
        <small>Lancaster County, Pennsylvania</small>
        <h2>
          Tell us about <em>your project.</em>
        </h2>
        <p>
          For an estimate, email your town, a few photos of the space and any
          measurements you have.
        </p>
        <a
          className="cta"
          href={"mailto:" + email + "?subject=Tile%20estimate"}
        >
          {email}
          <ArrowUpRight />
        </a>
        <div>
          © Stoltzfus Tile<a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
