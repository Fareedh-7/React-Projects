import Feature from "./components/Feature";
import Footer from "./components/Footer";
import Header from "./components/Header"
import Hero from "./components/Hero";

function App() {
  return (
    <>
      <Header title = "ReactSite"/>
      <Hero heading = "Build Modern Website with react" subHeading = "Learn React from the ground up by building real UI"/>
      <section style={styles.features}>
        <Feature title = "Reusable" description = "Break UI into clean components"/>
        <Feature title = "Fast" description = "React updates only what changes"/>
        <Feature title = "Scalable" description = "Perfect for growing apps"/>
      </section>
      <Footer text = "© 2026 React Website"/>
    </>
  );
}

const styles = {
  features:{
    display:"flex",
    justifyContent:"center",
    gap:"32px",
    paddingBottom:"80px"
  }
}

export default App
