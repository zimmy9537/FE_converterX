import { NavLink } from 'react-router-dom'

function NavBar() {
    return (
        <nav className="h-16 border-b border-(--app-border) bg-(--app-surface)/80 backdrop-blur">
            <div className="app-container flex h-full items-center justify-between">
                <NavLink to="/" className="text-xl font-bold text-(--app-text)">
                    ConverterX
                </NavLink>
                <div className="flex items-center gap-5 text-sm text-(--app-muted)">
                    <NavLink to="/" className="hover:text-(--app-text)">Home</NavLink>
                    <NavLink to="/pricing" className="hover:text-(--app-text)">Pricing</NavLink>
                    <NavLink to="/login" className="hover:text-(--app-text)">Login</NavLink>
                    <NavLink to="/register" className="hover:text-(--app-text)">Register</NavLink>
                </div>
            </div>
        </nav>
    )
}

export { NavBar }