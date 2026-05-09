import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button/Button';
import { COURSES } from '../../utils/constants';
import './ProfilePage.css';

const ProfilePage = () => {
    const { user, setUser, logout } = useAuth();
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ name: user ? .name || '', email: user ? .email || '' });

    const completedCourses = COURSES.filter(c => user ? .completedCourses ? .includes(c.id));

    const handleSave = () => {
        setUser(prev => ({...prev, ...form }));
        setEditing(false);
    };

    return ( <
        div className = "profile-page" >
        <
        div className = "profile-page__hero" >
        <
        div className = "container" >
        <
        div className = "profile-hero" >
        <
        div className = "profile-hero__avatar" > { user ? .name ? .split(' ').map(n => n[0]).join('') } <
        /div> <
        div className = "profile-hero__info" > {
            editing ? ( <
                div className = "profile-hero__edit-form" >
                <
                input value = { form.name }
                onChange = { e => setForm(f => ({...f, name: e.target.value })) }
                className = "profile-input"
                placeholder = "Full name" /
                >
                <
                input value = { form.email }
                onChange = { e => setForm(f => ({...f, email: e.target.value })) }
                className = "profile-input"
                placeholder = "Email"
                type = "email" /
                >
                <
                div className = "profile-hero__edit-actions" >
                <
                Button size = "sm"
                variant = "primary"
                onClick = { handleSave } > Save Changes < /Button> <
                Button size = "sm"
                variant = "ghost"
                onClick = {
                    () => setEditing(false) } > Cancel < /Button> <
                /div> <
                /div>
            ) : ( <
                >
                <
                h1 className = "profile-hero__name" > { user ? .name } < /h1> <
                p className = "profile-hero__email" > { user ? .email } < /p> <
                p className = "profile-hero__meta" >
                Member since { new Date(user ? .joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) } <
                /p> <
                div className = "profile-hero__actions" >
                <
                Button size = "sm"
                variant = "accent"
                onClick = {
                    () => setEditing(true) } > ✏️Edit Profile <
                /Button> <
                Button size = "sm"
                variant = "ghost"
                onClick = { logout } >
                Sign Out <
                /Button> <
                /div> <
                />
            )
        } <
        /div> <
        div className = "profile-hero__stats" >
        <
        div className = "profile-stat" >
        <
        span className = "profile-stat__icon" > ⚡ < /span> <
        span className = "profile-stat__value" > { user ? .points ? .toLocaleString() } < /span> <
        span className = "profile-stat__label" > Points < /span> <
        /div> <
        div className = "profile-stat" >
        <
        span className = "profile-stat__icon" > 🔥 < /span> <
        span className = "profile-stat__value" > { user ? .streak } < /span> <
        span className = "profile-stat__label" > Day Streak < /span> <
        /div> <
        div className = "profile-stat" >
        <
        span className = "profile-stat__icon" > 🏆 < /span> <
        span className = "profile-stat__value" > { completedCourses.length } < /span> <
        span className = "profile-stat__label" > Completed < /span> <
        /div> <
        div className = "profile-stat" >
        <
        span className = "profile-stat__icon" > 📚 < /span> <
        span className = "profile-stat__value" > { user ? .enrolledCourses ? .length } < /span> <
        span className = "profile-stat__label" > Enrolled < /span> <
        /div> <
        /div> <
        /div> <
        /div> <
        /div>

        <
        div className = "container profile-page__body" >
        <
        div className = "profile-page__grid" >
        <
        div className = "profile-page__main" > { /* Certificates */ } <
        section className = "profile-section" >
        <
        h2 className = "profile-section__title" > Certificates Earned < /h2> {
            completedCourses.length > 0 ? ( <
                div className = "certificates-list" > {
                    completedCourses.map(course => ( <
                        div key = { course.id }
                        className = "certificate-card" >
                        <
                        div className = "certificate-card__icon" > 🏆 < /div> <
                        div className = "certificate-card__body" >
                        <
                        h4 > { course.title } < /h4> <
                        p > Completed· Issued { new Date().toLocaleDateString() } < /p> <
                        /div> <
                        button className = "certificate-card__download" > ⬇Download < /button> <
                        /div>
                    ))
                } <
                /div>
            ) : ( <
                div className = "profile-empty" >
                <
                span > 🎓 < /span> <
                p > Complete a course to earn your first certificate! < /p> <
                /div>
            )
        } <
        /section>

        { /* Learning Activity */ } <
        section className = "profile-section" >
        <
        h2 className = "profile-section__title" > Learning Activity < /h2> <
        div className = "activity-grid" > {
            Array.from({ length: 52 }).map((_, week) => ( <
                div key = { week }
                className = "activity-week" > {
                    Array.from({ length: 7 }).map((_, day) => {
                        const active = Math.random() > 0.6;
                        const intensity = active ? Math.floor(Math.random() * 4) + 1 : 0;
                        return ( <
                            div key = { day }
                            className = { `activity-cell activity-cell--${intensity}` }
                            title = { `${intensity * 15} min` }
                            />
                        );
                    })
                } <
                /div>
            ))
        } <
        /div> <
        div className = "activity-legend" >
        <
        span > Less < /span> {
            [0, 1, 2, 3, 4].map(i => ( <
                div key = { i }
                className = { `activity-cell activity-cell--${i}` }
                />
            ))
        } <
        span > More < /span> <
        /div> <
        /section> <
        /div>

        <
        div className = "profile-page__sidebar" > { /* Level progress */ } <
        div className = "profile-widget" >
        <
        h3 className = "profile-widget__title" > Level Progress < /h3> <
        div className = "level-badge" >
        <
        span className = "level-badge__icon" > ⚡ < /span> <
        div >
        <
        p className = "level-badge__level" > Level 8— Scholar < /p> <
        p className = "level-badge__next" > 438 pts to Level 9 < /p> <
        /div> <
        /div> <
        div className = "profile-widget__bar" >
        <
        div className = "profile-widget__fill"
        style = {
            { width: '62%' } }
        /> <
        /div> <
        p className = "profile-widget__detail" > 2, 840 / 3, 278 XP < /p> <
        /div>

        { /* Skills */ } <
        div className = "profile-widget" >
        <
        h3 className = "profile-widget__title" > Skills < /h3> <
        div className = "skills-list" > {
            [
                { name: 'React', level: 85 },
                { name: 'Python', level: 70 },
                { name: 'TypeScript', level: 60 },
                { name: 'CSS/Design', level: 55 },
                { name: 'Web3/Solidity', level: 40 },
            ].map(({ name, level }) => ( <
                div key = { name }
                className = "skill-item" >
                <
                div className = "skill-item__header" >
                <
                span > { name } < /span> <
                span > { level } % < /span> <
                /div> <
                div className = "skill-item__bar" >
                <
                div className = "skill-item__fill"
                style = {
                    { width: `${level}%` } }
                /> <
                /div> <
                /div>
            ))
        } <
        /div> <
        /div> <
        /div> <
        /div> <
        /div> <
        /div>
    );
};

export default ProfilePage;