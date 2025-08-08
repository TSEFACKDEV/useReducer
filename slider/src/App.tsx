import React from 'react'
import Compteur from './Compteur'
import Course from './Course'

const App = () => {
  return (
    <div>
      <h1>Bienvenue dans l'application de courses</h1>
      <p>Utilisez les boutons pour contrôler la liste de courses.</p>
      {/* Ici, vous pouvez importer et utiliser le composant Course */}
      <Course />
    </div>
  )
}

export default App