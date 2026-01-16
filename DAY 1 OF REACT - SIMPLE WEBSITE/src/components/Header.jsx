function Header({title}) {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <span style={styles.logo}>{title}</span>
        <nav style={styles.nav}>
          <a href="#" style={styles.link}>Home</a>
          <a href="#" style={styles.link}>Features</a>
          <a href="#" style={styles.link}>Link</a>
        </nav>
      </header>
    </div>
  )
}

export default Header


const styles = {
  container: {
    backgroundColor: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid #e5e7eb",
  },
  header: {
    padding: "20px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1140px",
    margin: "auto",
  },
  logo: {
    fontWeight: 700,
    fontSize: "18px",
  },
  nav: {
    display: "flex",
    gap: "24px",
  },
  link: {
    textDecoration: "none",
    color: "#334155",
    fontSize: "14px",
  },
};