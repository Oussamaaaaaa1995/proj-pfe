// App.js
import React, { useEffect } from 'react';
import './App.css';
import InspectionForm from './Components/formulaire';
import { fetchProducts } from './api'; 

function App() {
  useEffect(() => {
    fetchProducts()
      .then(response => {
        console.log('Produits:', response.data);
      })
      .catch(error => {
        console.error('Erreur lors de la récupération des produits:', error);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Bienvenue</h1>
      </header>
      <InspectionForm />
    </div>
  );
}

export default App;
