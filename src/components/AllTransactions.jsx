import React from 'react'

function AllTransactions({ muveletek }) {
  const rendezettMuveletek = [...muveletek].sort((a, b) => new Date(b.datum) - new Date(a.datum));
  
  return (
    <div>
      <h3>Összes tranzakció</h3>
      {rendezettMuveletek.length === 0 ? (
        <p>Még nincsenek tranzakciók.</p>
      ) : (
        <ul>
          {rendezettMuveletek.map(m => (
            <li key={m.id}>
              <strong>{m.leiras}</strong> - {m.osszeg} Ft ({m.tipus}) - {m.kategoria} - {m.datum}
              {m.kartyaval && ' - Kártyával'}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default AllTransactions