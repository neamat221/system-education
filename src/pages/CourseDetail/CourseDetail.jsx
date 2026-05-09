import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button/Button';
import { COURSES } from '../../utils/constants';
import './CourseDetail.css';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [course, setCourse] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [openSection, setOpenSection] = useState(0);
    const [enrolling, setEnrolling] = useState(false);
    const [enrolled, setEnrolled] = useState(false);

    useEffect(() => {
        const found = COURSES.find(c => c.id === parseInt(id));
        setCourse(found || null);
        if (found && user) {
            setEnrolled(user.enrolledCourses ?.includes(found.id));
        }
    }, [id, user]);

    const handleEnroll = async() => {
        setEnrolling(true);
        await new Promise(r => setTimeout(r, 1000));
        setEnrolled(true);
        setEnrolling(false);
    };

    if (!course) return ( <div className = "course-detail__loading" >
        <div className = "loading-spinner" / >
        <p > Loading course... </p> </div >
    );

    return ( <div className = "course-detail" >
        <div className = "course-detail__hero"
        style = {
            { '--hero-color': course.color }
        } >
        <div className = "container" >
        <button className = "course-detail__back"
        onClick = {
            () => navigate('/courses')
        } > ←Back to Courses </button> 
        <div className = "course-detail__hero-inner" >
        <div className = "course-detail__hero-content" >
        <
        div className = "course-detail__badges" >
        <
        span className = "detail-badge detail-badge--category" > { course.category } < /span> <
        span className = "detail-badge" > { course.level } < /span> {
        course.bestseller && <span className = "detail-badge detail-badge--bestseller" > Bestseller </span>} </div > <
        h1 className = "course-detail__title" > { course.title } < /h1> <
        p className = "course-detail__subtitle" > { course.subtitle } < /p> <
        p className = "course-detail__description" > { course.description } < /p> <
        div className = "course-detail__meta" >
        <
        span > ⭐{ course.rating }({ course.reviews.toLocaleString() }
            reviews) < /span> <
        span > 👥{ course.students.toLocaleString() }
        students < /span> <
        span > 📚{ course.lessons }
        lessons < /span> <
        span > ⏱{ course.duration } < /span> < /
        div > <
        div className = "course-detail__instructor-row" >
        <
        div className = "course-detail__instructor-avatar" > { course.instructorAvatar } < /div> <
        div >
        <
        p className = "course-detail__instructor-name" > { course.instructor } < /p> <
        p className = "course-detail__instructor-title" > { course.instructorTitle } < /p> < /
        div > <
        /div> <
        div className = "course-detail__tags" > {
            course.tags.map(tag => ( <
                span key = { tag }
                className = "detail-tag" > { tag } < /span>
            ))
        } <
        /div> < /
        div > <
        div className = "course-detail__card" >
        <
        div className = "course-detail__card-image" >
        <
        span className = "course-detail__card-icon" > {
            course.category === 'Web Development' ? '🌐' : course.category === 'Data Science' ? '📊' : course.category === 'Design' ? '🎨' : course.category === 'Cloud' ? '☁️' : course.category === 'Blockchain' ? '⛓️' : '📱'
        } <
        /span> < /
        div > <
        div className = "course-detail__card-body" >
        <
        div className = "course-detail__price-row" >
        <
        span className = "course-detail__price" > $ { course.price } < /span> <
        span className = "course-detail__original-price" > $ { course.originalPrice } < /span> <
        span className = "course-detail__discount" > { Math.round((1 - course.price / course.originalPrice) * 100) } % OFF <
        /span> < /
        div > <
        Button variant = { enrolled ? 'teal' : 'primary' }
        size = "lg"
        fullWidth loading = { enrolling }
        onClick = { enrolled ? () => navigate('/dashboard') : handleEnroll } > { enrolled ? '▶ Continue Learning' : 'Enroll Now' } <
        /Button> <
        p className = "course-detail__guarantee" > ✓30 - day money - back guarantee <
        /p> <
        div className = "course-detail__includes" >
        <
        p className = "course-detail__includes-title" > This course includes: < /p> <
        ul >
        <
        li > 🎥{ course.duration }
        on - demand video < /li> <
        li > 📱Access on mobile and desktop < /li> <
        li > 🏆Certificate of completion < /li> <
        li > ♾️Full lifetime access < /li> <
        li > 🔖{ course.lessons }
        downloadable resources < /li> < /
        ul > <
        /div> < /
        div > <
        /div> < /
        div > <
        /div> < /
        div >

        <
        div className = "container course-detail__body" >
        <
        div className = "course-detail__tabs" > {
            ['overview', 'curriculum', 'instructor'].map(tab => ( <
                button key = { tab }
                className = { `course-detail__tab ${activeTab === tab ? 'course-detail__tab--active' : ''}` }
                onClick = {
                    () => setActiveTab(tab)
                } > { tab.charAt(0).toUpperCase() + tab.slice(1) } <
                /button>
            ))
        } <
        /div>

        <
        div className = "course-detail__tab-content" > {
            activeTab === 'overview' && ( <
                div className = "tab-overview" >
                <
                div className = "learn-grid" >
                <
                h2 > What You 'll Learn</> <
                div className = "learn-grid__items" > {
                    course.whatYouLearn.map((item, i) => ( <
                        div key = { i }
                        className = "learn-item" >
                        <
                        span className = "learn-item__check" > ✓ < /span> <
                        span > { item } < /span> < /
                        div >
                    ))
                } <
                /div> < /
                div > <
                /div>
            )
        }

        {
            activeTab === 'curriculum' && ( <
                    div className = "curriculum" >
                    <
                    div className = "curriculum__summary" >
                    <
                    span > { course.curriculum.reduce((a, s) => a + s.lessons, 0) }
                    lessons < /span> <
                    span > · < /span> <
                    span > { course.duration }
                    total < /span> < /
                    div> {
                        course.curriculum.map((section, i) => ( <div key = { i }
                                className = { `curriculum__section ${openSection === i ? 'open' : ''}` } >
                                <button className = "curriculum__section-header"
                                onClick = {
                                    () => setOpenSection(openSection === i ? -1 : i)
                                } >
                                <
                                span className = "curriculum__section-title" > { section.section } < /span> <
                                div className = "curriculum__section-meta" >
                                <
                                span > { section.lessons }
                                lessons· { section.duration } < /span> <
                                span className = "curriculum__section-chevron" > { openSection === i ? '▲' : '▼' } <
                                /span> < /
                                div > <
                                /button> {
                                openSection === i && ( <
                                    div className = "curriculum__section-body" > {
                                        Array.from({ length: Math.min(section.lessons, 4) }).map((_, li) => ( <
                                            div key = { li }
                                            className = "curriculum__lesson" >
                                            <
                                            span > ▶ < /span> <
                                            span > Lesson { li + 1 }: { section.section }—
                                            Part { li + 1 } < /span> <
                                            span className = "curriculum__lesson-duration" > 12: 30 < /span> < /
                                            div >
                                        ))
                                    } {
                                        section.lessons > 4 && ( <
                                            p className = "curriculum__more" > +{ section.lessons - 4 }
                                            more lessons < /p>
                                        )
                                    } <
                                    /div>
                                )
                            } <
                            /div>
                        ))
                } <
                /div>
        )
    }

    {
        activeTab === 'instructor' && ( <
            div className = "instructor-tab" >
            <
            div className = "instructor-profile" >
            <
            div className = "instructor-profile__avatar" > { course.instructorAvatar } < /div> <
            div >
            <
            h2 className = "instructor-profile__name" > { course.instructor } < /h2> <
            p className = "instructor-profile__title" > { course.instructorTitle } < /p> <
            div className = "instructor-profile__stats" >
            <
            span > ⭐{ course.rating }
            Rating < /span> <
            span > 👥{ course.students.toLocaleString() }
            Students < /span> <
            span > 🎓{ course.curriculum.length }
            Courses < /span> < /
            div > <
            p className = "instructor-profile__bio" > { course.instructor }
            is a seasoned professional at the forefront of { course.category.toLowerCase() }.With years of industry experience at top - tier companies, they bring real - world expertise and cutting - edge knowledge to every lesson.Their teaching methodology focuses on practical application and project - based learning to ensure students gain job - ready skills. <
            /p> < /
            div > <
            /div> < /
            div >
        )
    } <
    /div> < /
    div > <
        /div>
);
};

export default CourseDetail;