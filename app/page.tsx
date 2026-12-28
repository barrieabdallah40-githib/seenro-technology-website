import "./seenro-home.css";
import SeenroMotion from "@/components/seenro-motion";

export const metadata: import("next").Metadata = {
  title: "SEENRO | Building the Foundations of a Digital Future",
  description:
    "SEENRO Technology is building foundational cloud infrastructure, developer tools and AI-powered digital products to make technology more accessible across Africa.",
  alternates: {
    canonical: "/",
  },
};

const principles = [
  {
    number: "01",
    title: "Build",
    description:
      "Access foundational technology and intelligent tools to transform ideas into real digital products.",
  },
  {
    number: "02",
    title: "Ship",
    description:
      "Move from development to deployment with the infrastructure needed to bring products to life.",
  },
  {
    number: "03",
    title: "Own",
    description:
      "Create digital products, assets and systems that you can truly call your own.",
  },
  {
    number: "04",
    title: "Control",
    description:
      "Maintain control over your applications, infrastructure, data and digital operations.",
  },
];

const products = [
  {
    number: "01",
    symbol: "C",
    name: "SEENRO Core",
    category: "CLOUD INFRASTRUCTURE",
    description:
      "Foundational backend infrastructure and developer tools to build, power and manage modern digital applications.",
  },
  {
    number: "02",
    symbol: "S",
    name: "SEENRO Studio",
    category: "INTELLIGENT DEVELOPMENT",
    description:
      "An AI-powered building environment designed to help people turn ideas into websites, applications and digital products.",
  },
];

export default function Home() {
  return (
    <div className="seenro-home">
      <SeenroMotion />
<section className="seenro-hero" id="home">
        <div className="seenro-hero-content">
          <div className="seenro-eyebrow">
            <span className="seenro-status" />
            BUILDING THE FOUNDATIONS OF A DIGITAL FUTURE
          </div>

          <h1>
            Build without
            <br />
            limits. <span className="seenro-blue">Own your</span>
            <br />
            digital future.
          </h1>

          <p className="seenro-hero-description">
            The technology, infrastructure and intelligent tools
            empowering people and organizations to build, launch
            and control their digital future.
          </p>

          <div className="seenro-actions">
            <a href="#products" className="seenro-button">
              Discover what we&apos;re building ↗
            </a>

            <a href="#vision" className="seenro-secondary">
              Explore our vision ↓
            </a>
          </div>

          <div className="seenro-hero-footnote">
            INDEPENDENCE <span>·</span> INNOVATION
            <span>·</span> OWNERSHIP <span>·</span> CONTROL
          </div>
        </div>

        <div className="seenro-hero-scene" aria-hidden="true">
          <div className="seenro-scene-glow" />
          <div className="seenro-scene-ring seenro-ring-one" />
          <div className="seenro-scene-ring seenro-ring-two" />
          <div className="seenro-scene-ring seenro-ring-three" />
          <div className="seenro-scene-core">
            <img src="/seenro-symbol.png" alt="" />
          </div>

          <div className="seenro-scene-card seenro-card-top">
            <small>SEENRO CLOUD</small>
            <strong>Infrastructure</strong>
            <span className="seenro-card-indicator">● Systems layer</span>
          </div>

          <div className="seenro-scene-card seenro-card-left">
            <small>DEVELOPMENT</small>
            <strong>Build. Create.</strong>
            <span className="seenro-card-lines" />
          </div>

          <div className="seenro-scene-card seenro-card-right">
            <small>DIGITAL OWNERSHIP</small>
            <strong>Your systems.</strong>
            <span className="seenro-card-indicator">● Independent by design</span>
          </div>

          <div className="seenro-scene-node seenro-node-one" />
          <div className="seenro-scene-node seenro-node-two" />
          <div className="seenro-scene-node seenro-node-three" />
        </div>

        <div className="seenro-hero-bottom">
          <span>01 — A NEW DIGITAL FOUNDATION</span>
          <a href="#vision">SCROLL TO EXPLORE ↓</a>
        </div>
      </section>

      <section className="seenro-section" id="vision" data-seenro-reveal>
        <div className="seenro-tag">01 / THE OPPORTUNITY</div>

        <h2>
          The future is digital.
          <br />
          <span className="seenro-muted">
            Everyone should have
          </span>
          <br />
          the power to build it.
        </h2>

        <p className="seenro-copy">
          Technology is transforming how the world lives, works
          and creates opportunities. But building and owning
          digital products should not be limited by complexity,
          inaccessible infrastructure or unnecessary technical
          barriers.
        </p>

        <p className="seenro-copy">
          We believe everyone deserves the opportunity to
          participate in the digital economy and turn their
          ideas into something real.
        </p>
      </section>

      <section className="seenro-section seenro-dark" data-seenro-reveal>
        <div className="seenro-tag">OUR BELIEF</div>

        <h2>
          Foundations,
          <br />
          <span className="seenro-blue">not patchwork.</span>
        </h2>

        <p className="seenro-copy">
          We&apos;re building the underlying technology, infrastructure
          and intelligent tools that make digital innovation
          possible.
        </p>
      </section>

      <section className="seenro-section" id="mission" data-seenro-reveal>
        <div className="seenro-tag">02 / OUR MISSION</div>

        <h2>
          Empowering everyone
          <br />
          to <span className="seenro-blue">build, launch</span>
          <br />
          and own their digital future.
        </h2>

        <p className="seenro-copy">
          Our mission is to make foundational technology
          infrastructure and intelligent digital tools accessible,
          empowering individuals, developers, entrepreneurs,
          businesses and institutions to create, manage and
          control their own digital products and operations.
        </p>
      </section>

      <section className="seenro-section" data-seenro-reveal>
        <div className="seenro-tag">03 / OUR PHILOSOPHY</div>

        <h2>
          Four principles.
          <br />
          One direction.
        </h2>

        <p className="seenro-copy">
          Everything we build is guided by one fundamental
          belief: people should have the freedom and ability
          to create and control their digital future.
        </p>

        <div className="seenro-philosophy">
          {principles.map((item) => (
            <article className="seenro-pillar" data-seenro-reveal key={item.number}>
              <small>{item.number} / PRINCIPLE</small>
              <h3>{item.title}.</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="seenro-section seenro-products" id="products" data-seenro-reveal>
        <div className="seenro-tag">04 / WHAT WE&apos;RE BUILDING</div>

        <h2>
          Technology for
          <br />
          <span className="seenro-blue">what comes next.</span>
        </h2>

        <p className="seenro-copy">
          We&apos;re developing foundational infrastructure and
          intelligent tools to make building digital products
          more accessible.
        </p>

        <div className="seenro-product-grid">
          {products.map((product) => (
            <article className="seenro-product" data-seenro-reveal key={product.number}>
              <div className="seenro-tag">
                {product.number} / {product.category}
              </div>

              <div className="seenro-product-art">
                <svg viewBox="0 0 320 180" role="img" aria-label={product.name + " preview"} className="seenro-product-visual">
                  {product.number === "01" ? (
                    <g fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="35" y="25" width="250" height="130" rx="12" />
                      <path d="M35 55h250" />
                      <circle cx="53" cy="40" r="3" fill="currentColor" />
                      <circle cx="66" cy="40" r="3" fill="currentColor" />
                      <path d="m65 83 12 10-12 10M88 103h65M65 125h105" />
                    </g>
                  ) : (
                    <g fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M75 90h75M150 90l45-42M150 90l45 42" />
                      <rect x="25" y="68" width="50" height="44" rx="8" />
                      <rect x="195" y="25" width="90" height="38" rx="8" />
                      <rect x="195" y="117" width="90" height="38" rx="8" />
                      <circle cx="50" cy="90" r="5" fill="currentColor" />
                      <circle cx="215" cy="44" r="5" fill="currentColor" />
                      <circle cx="215" cy="136" r="5" fill="currentColor" />
                    </g>
                  )}
                </svg>
              </div>

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <div className="seenro-status">
                Under development
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="seenro-section" data-seenro-reveal>
        <div className="seenro-tag">05 / OUR BIGGER PICTURE</div>

        <h2>
          Building for Africa.
          <br />
          <span className="seenro-blue">
            Thinking beyond borders.
          </span>
        </h2>

        <p className="seenro-copy">
          We envision an Africa where individuals, entrepreneurs,
          developers and organizations have access to the
          technology and infrastructure needed to innovate,
          compete and participate in the global digital economy.
        </p>
      </section>

      <section className="seenro-section seenro-dark seenro-closing" id="contact" data-seenro-reveal>
        <div className="seenro-tag">06 / THE FUTURE STARTS HERE</div>

        <h2>
          Your ideas deserve
          <br />
          the right <span className="seenro-blue">foundations.</span>
        </h2>

        <p>
          Join us in building a future where everyone has
          the tools and freedom to create something meaningful.
        </p>

        <a href="mailto:barrievhernor879@gmail.com" className="seenro-button">
          Get in touch ↗
        </a>
      </section>
</div>
  );
}
