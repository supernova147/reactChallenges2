import { NavLink } from "react-router-dom";

export default function NavBar() {
return (
    <header className="nav">
        <div className="nav-title">The Three Applications</div>
        <nav>
            <NavLink to="/" end className={({isActive}) => isActive ? "active" : undefined}>Home</NavLink>
            <NavLink to="/movies" className={({isActive}) => isActive ? "active" : undefined}>Movies</NavLink>
            <NavLink to="/todos" className={({isActive}) => isActive ? "active" : undefined}>Todos</NavLink>
        </nav>
    </header>
);
}
