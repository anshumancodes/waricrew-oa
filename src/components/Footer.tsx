export default function Footer() {
  return (
    <footer style={footer.root}>
      <nav style={footer.links}>
        <a href="#" style={footer.link}>
          About
        </a>
        <a href="#" style={footer.link}>
          Terms
        </a>
        <a href="#" style={footer.link}>
          Contact
        </a>
      </nav>
      <p style={footer.copy}>
        © {new Date().getFullYear()} Skillpath. All rights reserved.
      </p>
    </footer>
  );
}
const footer: Record<string, React.CSSProperties> = {
  root: {
    width: "100%",
    boxSizing: "border-box",
    padding: "40px 5vw",
    borderTop: "2.5px solid #171717",
    background: "#171717",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    fontFamily:
      '"Comic Sans MS", "Chalkboard SE", "Marker Felt", cursive, sans-serif',
  },
  links: {
    display: "flex",
    gap: 28,
  },
  link: {
    color: "#FFD229",
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 800,
    letterSpacing: "0.05em",
  },
  copy: {
    margin: 0,
    fontSize: 13,
    color: "#888888",
    fontWeight: 600,
  },
};
