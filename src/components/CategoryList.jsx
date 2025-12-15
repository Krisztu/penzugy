import React from 'react'
import { useParams } from 'react-router-dom'

function CategoryList({ muveletek }) {
  const { category } = useParams();
  const szurtMuveletek = muveletek.filter(m => m.kategoria === category);
  
  return (
    <div>
      <h3>{category} kategória</h3>
      {szurtMuveletek.length === 0 ? (
        <p>Nincs tranzakció ebben a kategóriában.</p>
      ) : (
        <ul>
          {szurtMuveletek.map(m => (
            <li key={m.id}>
              <strong>{m.leiras}</strong> - {m.osszeg} Ft ({m.tipus}) - {m.datum}
              {m.kartyaval && ' - Kártyával'}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CategoryList