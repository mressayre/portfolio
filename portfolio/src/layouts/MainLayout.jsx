import { Outlet, Link } from 'react-router-dom';
import NavBar from '../components/Navbar';
import './MainLayout.css';

export default function Main() {
    return (
        <div className="main-layout">
            <header className="header">
                <Link to="/" className="main-logo">
                    <h1>Portfolio.</h1>
                </Link>
                <NavBar />
            </header>
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}