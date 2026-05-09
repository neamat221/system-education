import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const links = {
        Platform: [
            { label: 'Browse Courses', to: '/courses' },
            { label: 'Learning Paths', to: '/paths' },
            { label: 'Certificates', to: '/certificates' },
            { label: 'Mobile App', to: '/app' },
        ],
        Company: [
            { label: 'About Us', to: '/about' },
            { label: 'Careers', to: '/careers' },
            { label: 'Blog', to: '/blog' },
            { label: 'Press', to: '/press' },
        ],
        Support: [
            { label: 'Help Center', to: '/help' },
            { label: 'Contact Us', to: '/contact' },
            { label: 'Privacy Policy', to: '/privacy' },
            { label: 'Terms of Service', to: '/terms' },
        ],
    };

    return ( <
        footer className = "footer" >
        <
        div className = "footer__inner container" >
        <
        div className = "footer__brand" >
        <
        div className = "footer__logo" >
        <
        span className = "footer__logo-mark" > L < /span> <
        span className = "footer__logo-text" > learnify < /span> <
        /div> <
        p className = "footer__tagline" >
        Empowering learners worldwide with world - class education.Start your journey today. <
        /p> <
        div className = "footer__socials" > {
            ['𝕏', 'in', 'yt', 'gh'].map(icon => ( <
                a key = { icon }
                href = "#"
                className = "footer__social-icon" > { icon } < /a>
            ))
        } <
        /div> <
        /div>

        <
        div className = "footer__links" > {
            Object.entries(links).map(([heading, items]) => ( <
                div key = { heading }
                className = "footer__link-group" >
                <
                h4 className = "footer__link-heading" > { heading } < /h4> <
                ul className = "footer__link-list" > {
                    items.map(({ label, to }) => ( <
                        li key = { label } >
                        <
                        Link to = { to }
                        className = "footer__link" > { label } < /Link> <
                        /li>
                    ))
                } <
                /ul> <
                /div>
            ))
        } <
        /div> <
        /div>

        <
        div className = "footer__bottom" >
        <
        div className = "container" >
        <
        p > ©2025 Learnify.All rights reserved.Built with❤️
        for curious minds. < /p> <
        /div> <
        /div> <
        /footer>
    );
};

export default Footer;