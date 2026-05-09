import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar/Sidebar';
import CourseCard from '../../components/CourseCard/CourseCard';
import { COURSES } from '../../utils/constants';
import api from '../../services/api';
import './Dashboard.css';

const PROGRESS_MAP = { 1: 68, 3: 45, 5: 28 };

const Dashboard = () => {
        const { user } = useAuth();
        const [activeTab, setActiveTab] = useState('overview');
        const [progress, setProgress] = useState(null);
        const [enrolledCourses, setEnrolledCourses] = useState([]);

        useEffect(() => {
            api.getUserProgress(user ? .id).then(setProgress);
            if (user ? .enrolledCourses) {
                setEnrolledCourses(COURSES.filter(c => user.enrolledCourses.includes(c.id)));
            }
        }, [user]);

        const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
        const weekActivity = [45, 72, 30, 90, 60, 0, 38];

        return ( <
            div className = "dashboard" >
            <
            div className = "container dashboard__inner" >
            <
            Sidebar activeTab = { activeTab }
            onTabChange = { setActiveTab }
            />

            <
            main className = "dashboard__main" >
            <
            div className = "dashboard__header" >
            <
            div >
            <
            h1 className = "dashboard__greeting" >
            Good morning, { user ? .name ? .split(' ')[0] }👋 <
            /h1> <
            p className = "dashboard__subtext" > Continue your learning journey < /p> <
            /div> <
            div className = "dashboard__header-stats" >
            <
            div className = "header-stat" >
            <
            span className = "header-stat__value" > { user ? .streak } < /span> <
            span className = "header-stat__label" > 🔥Day Streak < /span> <
            /div> <
            div className = "header-stat" >
            <
            span className = "header-stat__value" > { progress ? .totalHours || 0 }
            h < /span> <
            span className = "header-stat__label" > ⏱Total Time < /span> <
            /div> <
            div className = "header-stat" >
            <
            span className = "header-stat__value" > { progress ? .coursesCompleted || 0 } < /span> <
            span className = "header-stat__label" > 🏆Completed < /span> <
            /div> <
            /div> <
            /div>

            { /* Weekly Goal */ } <
            div className = "weekly-goal" >
            <
            div className = "weekly-goal__top" >
            <
            div >
            <
            h3 > Weekly Learning Goal < /h3> <
            p > { progress ? .weeklyProgress || 0 }
            / {progress?.weeklyGoal || 70} minutes</p >
            <
            /div> <
            span className = "weekly-goal__percent" > { progress ? Math.round((progress.weeklyProgress / progress.weeklyGoal) * 100) : 0 } %
            <
            /span> <
            /div> <
            div className = "weekly-goal__bar" >
            <
            div className = "weekly-goal__fill"
            style = {
                { width: `${progress ? (progress.weeklyProgress / progress.weeklyGoal) * 100 : 0}%` } }
            /> <
            /div> <
            div className = "weekly-goal__days" > {
                weekDays.map((day, i) => ( <
                    div key = { i }
                    className = "weekly-goal__day" >
                    <
                    div className = "weekly-goal__day-bar"
                    style = {
                        { height: `${weekActivity[i]}%` } }
                    /> <
                    span > { day } < /span> <
                    /div>
                ))
            } <
            /div> <
            /div>

            { /* Continue Learning */ } <
            section className = "dashboard__section" >
            <
            div className = "dashboard__section-header" >
            <
            h2 > Continue Learning < /h2> <
            /div> <
            div className = "continue-cards" > {
                progress ? .recentActivity ? .map((item, i) => ( <
                    div key = { i }
                    className = "continue-card" >
                    <
                    div className = "continue-card__icon" > {
                        item.course.includes('React') ? '🌐' : item.course.includes('Python') ? '📊' : '⛓️'
                    } <
                    /div> <
                    div className = "continue-card__body" >
                    <
                    h4 className = "continue-card__course" > { item.course } < /h4> <
                    p className = "continue-card__lesson" > { item.lesson } < /p> <
                    div className = "continue-card__progress" >
                    <
                    div className = "continue-card__bar" >
                    <
                    div className = "continue-card__fill"
                    style = {
                        { width: `${item.progress}%` } }
                    /> <
                    /div> <
                    span > { item.progress } % < /span> <
                    /div> <
                    /div> <
                    div className = "continue-card__meta" >
                    <
                    span className = "continue-card__time" > { item.time } < /span> <
                    button className = "continue-card__btn" > Resume→ < /button> <
                    /div> <
                    /div>
                ))
            } <
            /div> <
            /section>

            { /* Enrolled Courses */ } <
            section className = "dashboard__section" >
            <
            div className = "dashboard__section-header" >
            <
            h2 > My Courses < /h2> <
            span className = "dashboard__section-count" > { enrolledCourses.length }
            enrolled < /span> <
            /div> <
            div className = "courses-grid-sm" > {
                enrolledCourses.map(course => ( <
                    CourseCard key = { course.id }
                    course = { course }
                    enrolled = { true }
                    progress = { PROGRESS_MAP[course.id] || 0 }
                    />
                ))
            } <
            /div> <
            /section>

            { /* Achievements */ } <
            section className = "dashboard__section" >
            <
            div className = "dashboard__section-header" >
            <
            h2 > Recent Achievements < /h2> <
            /div> <
            div className = "achievements-grid" > {
                [
                    { icon: '🔥', title: '2-Week Streak', desc: 'Learned 14 days in a row', earned: true },
                    { icon: '⭐', title: 'First Course', desc: 'Completed your first course', earned: true },
                    { icon: '💡', title: 'Fast Learner', desc: 'Finished 3 lessons in one day', earned: true },
                    { icon: '🎯', title: 'Goal Crusher', desc: 'Hit your weekly goal 3x', earned: false },
                    { icon: '🏆', title: 'Honor Roll', desc: 'Scored 95%+ on a quiz', earned: false },
                    { icon: '🚀', title: 'Rocket Student', desc: 'Enrolled in 5+ courses', earned: false },
                ].map(({ icon, title, desc, earned }) => ( <
                        div key = { title }
                        className = { `achievement-card ${earned ? '' : 'achievement-card--locked'}` } >
                        <
                        span className = "achievement-card__icon" > { icon } < /span> <
                        div >
                        <
                        p className = "achievement-card__title" > { title } < /p> <
                        p className = "achievement-card__desc" > { desc } < /p> <
                        /div> {
                            earned && < span className = "achievement-card__check" > ✓ < /span>} <
                                /div>
                        ))
                } <
                /div> <
                /section> <
                /main> <
                /div> <
                /div>
            );
        };

        export default Dashboard;