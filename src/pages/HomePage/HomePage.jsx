import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CourseCard from '../../components/CourseCard/CourseCard';
import Button from '../../components/Button/Button';
import { COURSES, STATS, TESTIMONIALS, CATEGORIES } from '../../utils/constants';
import './HomePage.css';

const HomePage = () => {
    const navigate = useNavigate();
    const [featuredCourses, setFeaturedCourses] = useState([]);

    useEffect(() => {
        setFeaturedCourses(COURSES.filter(c => c.featured));
    }, []);

    return ( <
        div className = "home" > { /* Hero */ } <
        section className = "hero" >
        <
        div className = "hero__bg" >
        <
        div className = "hero__orb hero__orb--1" / >
        <
        div className = "hero__orb hero__orb--2" / >
        <
        div className = "hero__orb hero__orb--3" / >
        <
        div className = "hero__grid" / >
        <
        /div> <
        div className = "container hero__inner" >
        <
        div className = "hero__content" >
        <
        div className = "hero__badge" >
        <
        span className = "hero__badge-dot" / >
        <
        span > 🎓240, 000 + students learning now < /span> <
        /div> <
        h1 className = "hero__title" >
        Unlock Your < br / >
        <
        span className = "hero__title-accent" > Potential < /span><br / >
        Learn Anything <
        /h1> <
        p className = "hero__subtitle" >
        World - class courses taught by industry leaders.From code to design,
        data to cloud— master the skills that matter most. <
        /p> <
        div className = "hero__cta" >
        <
        Button size = "xl"
        variant = "primary"
        onClick = {
            () => navigate('/courses') } >
        Explore Courses <
        /Button> <
        Button size = "xl"
        variant = "ghost"
        onClick = {
            () => navigate('/dashboard') } > ▶View Demo <
        /Button> <
        /div> <
        div className = "hero__trust" >
        <
        div className = "hero__trust-avatars" > {
            ['SC', 'JO', 'MR', 'CM', 'PS'].map(i => ( <
                div key = { i }
                className = "hero__trust-avatar" > { i } < /div>
            ))
        } <
        /div> <
        p > Join < strong > 12, 000 + < /strong> students enrolled this week</p >
        <
        /div> <
        /div> <
        div className = "hero__visual" >
        <
        div className = "hero__card hero__card--main animate-float" >
        <
        div className = "hero__card-header" >
        <
        div className = "hero__card-dots" >
        <
        span / > < span / > < span / >
        <
        /div> <
        /div> <
        div className = "hero__card-content" >
        <
        div className = "hero__card-label" > 📊Course Progress < /div> <
        div className = "hero__card-bars" > {
            [82, 64, 91, 47, 73].map((w, i) => ( <
                div key = { i }
                className = "hero__card-bar" >
                <
                div className = "hero__card-bar-fill"
                style = {
                    { width: `${w}%`, animationDelay: `${i * 0.1}s` } }
                /> <
                /div>
            ))
        } <
        /div> <
        /div> <
        /div> <
        div className = "hero__card hero__card--badge" >
        <
        span > 🏆 < /span> <
        div >
        <
        strong > Certificate Earned! < /strong> <
        small > React Mastery < /small> <
        /div> <
        /div> <
        div className = "hero__card hero__card--streak" >
        <
        span > 🔥 < /span> <
        div >
        <
        strong > 14 Day Streak < /strong> <
        small > Keep it up! < /small> <
        /div> <
        /div> <
        /div> <
        /div> <
        /section>

        { /* Stats */ } <
        section className = "stats" >
        <
        div className = "container stats__inner" > {
            STATS.map(({ value, label }) => ( <
                div key = { label }
                className = "stats__item" >
                <
                span className = "stats__value" > { value } < /span> <
                span className = "stats__label" > { label } < /span> <
                /div>
            ))
        } <
        /div> <
        /section>

        { /* Categories */ } <
        section className = "categories section" >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > Browse by Category < /h2> <
        button className = "section-link"
        onClick = {
            () => navigate('/courses') } > View all→ < /button> <
        /div> <
        div className = "categories__grid" > {
            CATEGORIES.filter(c => c.id !== 'all').map(cat => ( <
                div key = { cat.id }
                className = "category-chip"
                onClick = {
                    () => navigate(`/courses?category=${cat.id}`) } >
                <
                span className = "category-chip__icon" > { cat.icon } < /span> <
                span className = "category-chip__label" > { cat.label } < /span> <
                span className = "category-chip__count" > { COURSES.filter(c => c.category === cat.id).length }
                courses <
                /span> <
                /div>
            ))
        } <
        /div> <
        /div> <
        /section>

        { /* Featured Courses */ } <
        section className = "featured section" >
        <
        div className = "container" >
        <
        div className = "section-header" >
        <
        h2 className = "section-title" > Featured Courses < /h2> <
        button className = "section-link"
        onClick = {
            () => navigate('/courses') } > See all courses→ < /button> <
        /div> <
        div className = "courses-grid" > {
            featuredCourses.map(course => ( <
                CourseCard key = { course.id }
                course = { course }
                />
            ))
        } <
        /div> <
        /div> <
        /section>

        { /* Testimonials */ } <
        section className = "testimonials section" >
        <
        div className = "container" >
        <
        div className = "section-header center" >
        <
        span className = "section-eyebrow" > Student Stories < /span> <
        h2 className = "section-title" > Real Results, Real People < /h2> <
        /div> <
        div className = "testimonials__grid" > {
            TESTIMONIALS.map(t => ( <
                div key = { t.id }
                className = "testimonial-card" >
                <
                div className = "testimonial-card__stars" > { '★'.repeat(t.rating) } <
                /div> <
                p className = "testimonial-card__text" > "{t.text}" < /p> <
                div className = "testimonial-card__author" >
                <
                div className = "testimonial-card__avatar" > { t.avatar } < /div> <
                div >
                <
                p className = "testimonial-card__name" > { t.name } < /p> <
                p className = "testimonial-card__role" > { t.role } < /p> <
                /div> <
                /div> <
                div className = "testimonial-card__course" >
                <
                span > 📚 < /span> {t.course} <
                /div> <
                /div>
            ))
        } <
        /div> <
        /div> <
        /section>

        { /* CTA */ } <
        section className = "cta-section section" >
        <
        div className = "container" >
        <
        div className = "cta-box" >
        <
        div className = "cta-box__orb" / >
        <
        span className = "cta-box__eyebrow" > Limited Time Offer < /span> <
        h2 className = "cta-box__title" > Start Learning Today < /h2> <
        p className = "cta-box__subtitle" >
        Get unlimited access to 8, 500 + courses
        for just $29 / month.Cancel anytime.No risk. <
        /p> <
        div className = "cta-box__actions" >
        <
        Button size = "xl"
        variant = "accent"
        onClick = {
            () => navigate('/courses') } >
        Get Full Access <
        /Button> <
        span className = "cta-box__note" > ✓7 - day free trial·✓ No credit card needed < /span> <
        /div> <
        /div> <
        /div> <
        /section> <
        /div>
    );
};

export default HomePage;