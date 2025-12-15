import React from 'react'
import { Link } from 'react-router-dom'

function NavMenu() {
  return (
    <nav>
      <Link to="/dashboard">Áttekintés</Link>
      <Link to="/felvitel/kiadas">Kiadás felvitele</Link>
      <Link to="/felvitel/bevetel">Bevétel felvitele</Link>
      <Link to="/lista/összes">Listázás</Link>
    </nav>
  )
}

export default NavMenu