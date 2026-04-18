import React, { Component } from 'react'
import { Button, Card, Badge } from 'react-bootstrap'
import { FaUser, FaBriefcase, FaClock } from 'react-icons/fa'
import maPhoto from './assets/IMG_20240820_183309_607.jpg'

class App extends Component {

  // L'état de notre composant
  constructor(props) {
    super(props)
    this.state = {
      personne: {
        fullName: "Roxanne Kouadio",
        bio: "Passionné de développement web, j'apprends React depuis 3 mois et je progresse chaque jour.",
        imgSrc: maPhoto,
        profession: "Développeur Frontend Junior"
      },
      montre: false,  // au départ le profil est caché
      secondes: 0     // compteur de temps
    }

    // on lie les méthodes à this
    this.toggleMontre = this.toggleMontre.bind(this)
  }

  // Quand le composant est monté, on démarre le compteur
  componentDidMount() {
    this.monIntervalle = setInterval(() => {
      this.setState((prev) => ({
        secondes: prev.secondes + 1
      }))
    }, 1000)
  }

  // Quand le composant est démonté, on arrête le compteur
  componentWillUnmount() {
    clearInterval(this.monIntervalle)
  }

  // La fonction qui bascule montre entre true et false
  toggleMontre() {
    this.setState((prev) => ({
      montre: !prev.montre
    }))
  }

  render() {
    const { personne, montre, secondes } = this.state

    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#0f0f1a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px'
      }}>

        <h1 style={{ color: 'white', marginBottom: '20px' }}>
          Mon Profil React 👤
        </h1>

        {/* Compteur de temps */}
        <div style={{
          color: '#aaa',
          marginBottom: '20px',
          fontSize: '0.95rem'
        }}>
          <FaClock style={{ marginRight: '8px', color: '#f0c040' }} />
          Composant monté depuis : <strong style={{ color: 'white' }}>{secondes} secondes</strong>
        </div>

        {/* Bouton qui bascule l'affichage */}
        <Button
          variant={montre ? "danger" : "success"}
          onClick={this.toggleMontre}
          style={{ marginBottom: '25px', borderRadius: '20px', padding: '10px 30px' }}
        >
          {montre ? "Cacher le profil 🙈" : "Afficher le profil 👁️"}
        </Button>

        {/* Le profil — s'affiche seulement si montre est true */}
        {montre && (
          <Card style={{
            width: '22rem',
            borderRadius: '15px',
            overflow: 'hidden',
            boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
            backgroundColor: '#1a1a2e',
            color: 'white',
            border: 'none'
          }}>
            <Card.Img
              variant="top"
              src={personne.imgSrc}
              style={{ height: '220px', objectFit: 'cover' }}
            />
            <Card.Body>
              <Card.Title style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
                <FaUser style={{ marginRight: '8px', color: '#3498db' }} />
                {personne.fullName}
              </Card.Title>

              <Badge bg="warning" text="dark" style={{ marginBottom: '12px' }}>
                <FaBriefcase style={{ marginRight: '5px' }} />
                {personne.profession}
              </Badge>

              <Card.Text style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6' }}>
                {personne.bio}
              </Card.Text>
            </Card.Body>
          </Card>
        )}

      </div>
    )
  }
}

export default App