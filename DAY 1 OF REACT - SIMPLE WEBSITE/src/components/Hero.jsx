function Hero({heading,subHeading}) {
  return (
    <section style={styles.hero}>
      <h1 style={styles.heading}>{heading}</h1>
      <p style={styles.text}>{subHeading}</p>
      <button style={styles.button}>Get Started</button>
    </section>
  )
}

export default Hero


const styles = {
  hero: {
    padding: "100px 32px",
    textAlign: "center",
  },
  heading: {
    fontSize: "40px",
    fontWeight: 800,
    marginBottom: "16px",
  },
  text: {
    fontSize: "18px",
    color: "#475569",
    maxWidth: "600px",
    margin: "0 auto 32px",
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#6366f1",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};