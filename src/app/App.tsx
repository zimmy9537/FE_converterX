import { NavBar } from '../features/navigation/NavBar'
import { Outlet } from 'react-router-dom'

function App() {
  return (
    <div className="page-shell">
      <NavBar />
      <main className="app-container py-12 md:py-16">
        <Outlet />
      </main>
    </div>
  )
}

export default App
