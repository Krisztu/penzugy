import React from 'react'
import { Outlet } from 'react-router-dom'
import NavMenu from './NavMenu'

function MainLayout() {
  return (
    <div>
      <NavMenu/>
      <Outlet/>
    </div>
  )
}

export default MainLayout