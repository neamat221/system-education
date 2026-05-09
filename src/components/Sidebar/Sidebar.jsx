import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const navItems = [
    { icon: '🏠', label: 'Dashboard', to: '/dashboard' },
    { icon: '📚', label: 'My Courses', to: '/dashboard?tab=courses' },
    { icon: '🏆', label: 'Achievements', to: '/dashboard?tab=achievements' },
    { icon: '📊', label: 'Progress', to: '/dashboard?tab=progress' },
    { icon: '⚙️', label: 'Settings', to: '/profile' },
];

const Sidebar = ({ activeTab, onTabChange }) => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    return ( <
        aside className = "sidebar" >
        <
        div className = "sidebar__user" >
        <
        div className = "sidebar__avatar" > { user ? .name ? .split(' ').map(n => n[0]).join('') || 'U' } <
        /div> <
        div className = "sidebar__user-info" >
        <
        span className = "sidebar__user-name" > { user ? .name } < /span> <
        span className = "sidebar__user-role" > Student < /span> <
        /div> <
        /div>

        <
        div className = "sidebar__streak" >
        <
        span className = "sidebar__streak-icon" > 🔥 < /span> <
        div >
        <
        p className = "sidebar__streak-value" > { user ? .streak }
        day streak < /p> <
        p className = "sidebar__streak-sub" > Keep it up! < /p> <
        /div> <
        /div>

        <
        nav className = "sidebar__nav" > {
            navItems.map(({ icon, label, to }) => {
                const tab = to.includes('?tab=') ? to.split('?tab=')[1] : null;
                const isActive = tab ? activeTab === tab : !activeTab || activeTab === 'overview';
                return ( <
                    button key = { label }
                    className = { `sidebar__nav-item ${isActive ? 'sidebar__nav-item--active' : ''}` }
                    onClick = {
                        () => {
                            if (tab && onTabChange) onTabChange(tab);
                            navigate(to);
                        }
                    } >
                    <
                    span className = "sidebar__nav-icon" > { icon } < /span> <
                    span > { label } < /span> <
                    /button>
                );
            })
        } <
        /nav>

        <
        div className = "sidebar__points" >
        <
        p className = "sidebar__points-label" > Total Points < /p> <
        p className = "sidebar__points-value" > ⚡{ user ? .points ? .toLocaleString() } < /p> <
        div className = "sidebar__points-bar" >
        <
        div className = "sidebar__points-fill"
        style = {
            { width: '62%' } }
        /> <
        /div> <
        p className = "sidebar__points-next" > 438 pts to next level < /p> <
        /div> <
        /aside>
    );
};

export default Sidebar;