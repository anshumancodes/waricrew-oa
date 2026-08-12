export default function Header() {
  return (
    <section style={hero.section}>
      <div style={hero.eyebrow}>SKILLPATH</div>
      <h1 style={hero.heading}>
        Learn things that
        <br />
        actually matter.
      </h1>
      <p style={hero.sub}>
        Practical courses built for people who want to do real work, not just
        collect certificates.
      </p>
      <a href="#courses" style={hero.cta}>
        Browse courses →
      </a>
    </section>
  );
}
const hero: Record<string, React.CSSProperties> = {
  section: {
    width: "100%",
    boxSizing: "border-box",
    padding: "120px 5vw 100px",
    background: "#FFD229",
    borderBottom: "2.5px solid #171717",
    fontFamily:
      '"Comic Sans MS", "Chalkboard SE", "Marker Felt", cursive, sans-serif',
  },
  eyebrow: {
    display: "inline-block",
    fontSize: 13,
    fontWeight: 800,
    letterSpacing: "0.1em",
    marginBottom: 24,
    padding: "7px 14px",
    background: "#171717",
    color: "#FFD229",
    borderRadius: 999,
    transform: "rotate(-2deg)",
  },
  heading: {
    margin: "0 0 20px",
    fontSize: "clamp(52px, 8vw, 100px)",
    lineHeight: 0.92,
    letterSpacing: "-0.055em",
    fontWeight: 900,
    color: "#171717",
  },
  sub: {
    margin: "0 0 40px",
    maxWidth: 520,
    fontSize: 18,
    lineHeight: 1.5,
    color: "#333333",
    fontWeight: 500,
  },
  cta: {
    display: "inline-block",
    padding: "16px 28px",
    background: "#171717",
    color: "#FFD229",
    fontFamily: "inherit",
    fontSize: 16,
    fontWeight: 900,
    textDecoration: "none",
    border: "2.5px solid #171717",
    boxShadow: "5px 5px 0 #171717",
    transition: "transform 150ms ease, box-shadow 150ms ease",
  },
};
