export default function Footer() {
  return (
    <footer
      className="footer"
      style={{
        paddingBottom: "110px",
        textAlign: "center",
        width: "100%",
        justifyContent: "center",
      }}
    >
      <p style={{ color: "rgba(255, 255, 255, 0.52)", fontSize: "0.9rem", letterSpacing: "0.01em" }}>
        © {new Date().getFullYear()} | Chaithanya Reddy Pedhagali. All rights reserved.
      </p>
    </footer>
  );
}
