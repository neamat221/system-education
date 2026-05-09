import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { user, isLoggedIn } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/courses', label: 'Courses' },
        { to: '/dashboard', label: 'My Learning' },
    ];

    return ( <
        header className = { `header ${scrolled ? 'header--scrolled' : ''}` } >
        <
        div className = "header__inner container" >
        <
        Link to = "/"
        className = "header__logo" >
        <
        span className = "header__logo-mark" > L < /span> <
        span className = "header__logo-text" > learnify < /span> <
        /Link>

        <
        nav className = { `header__nav ${menuOpen ? 'header__nav--open' : ''}` } > {
            navLinks.map(({ to, label }) => ( <
                Link key = { to }
                to = { to }
                className = { `header__nav-link ${location.pathname === to ? 'header__nav-link--active' : ''}` }
                onClick = {
                    () => setMenuOpen(false) } >
                { label } <
                /Link>
            ))
        } <
        /nav>

        <
        div className = "header__actions" > {
            isLoggedIn && user ? ( <
                >
                <
                div className = "header__points" >
                <
                span className = "header__points-icon" > ⚡ < /span> <
                span > { user.points.toLocaleString() } < /span> <
                /div> <
                button className = "header__avatar"
                onClick = {
                    () => { navigate('/profile');
                        setMenuOpen(false); } }
                title = { user.name } >
                { user.name.split(' ').map(n => n[0]).join('') } <
                /button> <
                />
            ) : ( <
                >
                <
                Link to = "/login"
                className = "header__btn header__btn--ghost" > Sign In < /Link> <
                Link to = "/signup"
                className = "header__btn header__btn--primary" > Get Started < /Link> <
                />
            )
        } <
        button className = { `header__hamburger ${menuOpen ? 'header__hamburger--open' : ''}` }
        onClick = {
            () => setMenuOpen(!menuOpen) }
        aria - label = "Toggle menu" >
        <
        span / > < span / > < span / >
        <
        /button> <
        /div> <
        /div> <
        /header>
    );
};

export default Header;