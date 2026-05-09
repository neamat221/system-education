import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CourseCard from '../../components/CourseCard/CourseCard';
import { COURSES, CATEGORIES, LEVELS } from '../../utils/constants';
import './CoursesPage.css';

const CoursesPage = () => {
        const [searchParams] = useSearchParams();
        const [courses, setCourses] = useState(COURSES);
        const [search, setSearch] = useState('');
        const [category, setCategory] = useState(searchParams.get('category') || 'all');
        const [level, setLevel] = useState('All Levels');
        const [sort, setSort] = useState('popular');

        useEffect(() => {
            let filtered = [...COURSES];

            if (search) {
                const q = search.toLowerCase();
                filtered = filtered.filter(c =>
                    c.title.toLowerCase().includes(q) ||
                    c.instructor.toLowerCase().includes(q) ||
                    c.tags.some(t => t.toLowerCase().includes(q))
                );
            }
            if (category !== 'all') {
                filtered = filtered.filter(c => c.category === category);
            }
            if (level !== 'All Levels') {
                filtered = filtered.filter(c => c.level === level);
            }

            if (sort === 'popular') filtered.sort((a, b) => b.students - a.students);
            else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
            else if (sort === 'newest') filtered.sort((a, b) => b.id - a.id);
            else if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
            else if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);

            setCourses(filtered);
        }, [search, category, level, sort]);

        return ( <
                div className = "courses-page" >
                <
                div className = "courses-page__hero" >
                <
                div className = "container" >
                <
                h1 className = "courses-page__title" > Explore Courses < /h1> <
                p className = "courses-page__subtitle" >
                Master in -demand skills with hands - on projects and real - world mentorship <
                /p> <
                div className = "courses-page__search" >
                <
                span className = "courses-page__search-icon" > 🔍 < /span> <
                input type = "text"
                placeholder = "Search courses, topics, or instructors..."
                value = { search }
                onChange = { e => setSearch(e.target.value) }
                className = "courses-page__search-input" /
                > {
                    search && ( <
                        button className = "courses-page__search-clear"
                        onClick = {
                            () => setSearch('') } > ✕ < /button>
                    )
                } <
                /div> <
                /div> <
                /div>

                <
                div className = "container" >
                <
                div className = "courses-page__filters" >
                <
                div className = "courses-page__categories" > {
                    CATEGORIES.map(cat => ( <
                        button key = { cat.id }
                        className = { `filter-tab ${category === cat.id ? 'filter-tab--active' : ''}` }
                        onClick = {
                            () => setCategory(cat.id) } >
                        { cat.icon } { cat.label } <
                        /button>
                    ))
                } <
                /div> <
                div className = "courses-page__controls" >
                <
                select value = { level }
                onChange = { e => setLevel(e.target.value) }
                className = "filter-select" >
                {
                    LEVELS.map(l => < option key = { l } > { l } < /option>)} <
                        /select> <
                        select value = { sort }
                        onChange = { e => setSort(e.target.value) }
                        className = "filter-select" >
                        <
                        option value = "popular" > Most Popular < /option> <
                        option value = "rating" > Top Rated < /option> <
                        option value = "newest" > Newest < /option> <
                        option value = "price-low" > Price: Low to High < /option> <
                        option value = "price-high" > Price: High to Low < /option> <
                        /select> <
                        /div> <
                        /div>

                        <
                        div className = "courses-page__results" >
                        <
                        p className = "courses-page__count" >
                        Showing < strong > { courses.length } < /strong> course{courses.length !== 1 ? 's' : ''} { category !== 'all' && ` in ${category}` } <
                        /p> <
                        /div>

                        {
                            courses.length > 0 ? ( <
                                div className = "courses-grid" > {
                                    courses.map(course => ( <
                                        CourseCard key = { course.id }
                                        course = { course }
                                        />
                                    ))
                                } <
                                /div>
                            ) : ( <
                                div className = "courses-page__empty" >
                                <
                                span > 🔍 < /span> <
                                h3 > No courses found < /h3> <
                                p > Try adjusting your filters or search query < /p> <
                                button className = "courses-page__reset"
                                onClick = {
                                    () => { setSearch('');
                                        setCategory('all');
                                        setLevel('All Levels'); } } >
                                Reset Filters <
                                /button> <
                                /div>
                            )
                        } <
                        /div> <
                        /div>
                    );
                };

                export default CoursesPage;