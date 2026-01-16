
function Feature({title,description}) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.text}>{description}</p>
    </div>
  )
}

export default Feature


const styles = {
  card: {
    backgroundColor: "white",
    padding: "28px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    width: "260px",
  },
  title: {
    marginBottom: "12px",
    fontSize: "18px",
  },
  text: {
    color: "#475569",
    fontSize: "14px",
  },
};