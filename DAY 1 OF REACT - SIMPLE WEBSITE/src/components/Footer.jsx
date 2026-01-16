function Footer({text}) {
  return (
    <footer style={styles.footer}>
      <p>{text}</p>
    </footer>
  )
}

export default Footer


const styles = {
  footer: {
    textAlign: "center",
    padding: "32px",
    color: "#64748b",
    fontSize: "14px",
  },
};