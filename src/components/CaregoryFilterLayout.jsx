import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function CategoryFilterLayout({ muveletek }) {
  const kategoriak = [...new Set(muveletek.map(m => m.kategoria))];
  
  return (
    <div>
      <h2>Tranzakciók listája</h2>
      <nav>
        <Link to="/lista/összes">Összes</Link>
        {kategoriak.map(kat => (
          <Link key={kat} to={`/lista/${kat}`}>{kat}</Link>
        ))}
      </nav>
      <Outlet />
    </div>
  )
}

export default CategoryFilterLayout