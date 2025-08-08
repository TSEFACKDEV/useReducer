import React from 'react'
import Compteur from './Compteur'

const App = () => {
  return (
    <div>
      <h1>Bienvenue dans l'application de compteur</h1>
      <p>Utilisez les boutons pour contrôler le compteur.</p>
      {/* Ici, vous pouvez importer et utiliser le composant Compteur */}
      <Compteur />
    </div>
  )
}

export default App