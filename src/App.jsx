import { motion } from 'framer-motion'
import domPhoto from './assets/dom.jpg'

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <h2 className="logo">TOLONJANAHARY Clairacin Dominique</h2>
          <div className="nav-links">
            <a href="#about">À propos</a>
            <a href="#projects">Projets</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section avec photo */}
      <section className="hero">
        <div className="hero-content">
          <motion.img 
            src={domPhoto} 
            alt="Ma photo"
            className="hero-photo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          />

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1>Salut, je suis <span className="highlight">Dominique</span></h1>
            <h2>Développeur Web Full Stack</h2>
            <p>Je crée des expériences digitales modernes et performantes.</p>
            
            <div className="hero-buttons">
              <motion.a 
                href="#projects" 
                className="btn primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Voir mes projets
              </motion.a>
              <motion.a 
                href="#contact" 
                className="btn secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Me contacter
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* À propos */}
      <section id="about" className="section">
        <h2>À propos de moi</h2>
        <p>Remplace ce texte par ta présentation...</p>
      </section>

      <section id="projects" className="section">
        <h2>Mes Projets</h2>
        <p>Les projets arriveront ici...</p>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Tu peux me contacter ici.</p>
      </section>
    </div>
  )
}

export default App