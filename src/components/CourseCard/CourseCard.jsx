import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CourseCard.css';

const StarRating = ({ rating }) => {
    return ( <
        span className = "star-rating" > { '★'.repeat(Math.round(rating)) } { '☆'.repeat(5 - Math.round(rating)) } <
        /span>
    );
};

const CourseCard = ({ course, enrolled = false, progress = 0 }) => {
        const navigate = useNavigate();

        const levelColors = {
            Beginner: 'teal',
            Intermediate: 'accent',
            Advanced: 'rose',
        };

        return ( <
            div className = "course-card"
            onClick = {
                () => navigate(`/courses/${course.id}`) }
            style = {
                { '--card-color': course.color, '--card-accent': course.accent } } >
            <
            div className = "course-card__image" >
            <
            div className = "course-card__image-bg" >
            <
            span className = "course-card__category-icon" > {
                course.category === 'Web Development' ? '🌐' : course.category === 'Data Science' ? '📊' : course.category === 'Design' ? '🎨' : course.category === 'Cloud' ? '☁️' : course.category === 'Blockchain' ? '⛓️' : '📱'
            } <
            /span> <
            /div> <
            div className = "course-card__badges" > {
                course.bestseller && < span className = "badge badge--bestseller" > Bestseller < /span>} <
                span className = { `badge badge--level badge--${levelColors[course.level]}` } > { course.level } <
                /span> <
                /div> <
                div className = "course-card__discount" > { Math.round((1 - course.price / course.originalPrice) * 100) } % OFF <
                /div> <
                /div>

                <
                div className = "course-card__body" >
                <
                span className = "course-card__category" > { course.category } < /span> <
                h3 className = "course-card__title" > { course.title } < /h3> <
                p className = "course-card__subtitle" > { course.subtitle } < /p>

                <
                div className = "course-card__instructor" >
                <
                span className = "course-card__instructor-avatar" > { course.instructorAvatar } < /span> <
                span className = "course-card__instructor-name" > { course.instructor } < /span> <
                /div>

                <
                div className = "course-card__meta" >
                <
                span className = "course-card__meta-item" >
                <
                span > 📚 < /span> {course.lessons} lessons <
                /span> <
                span className = "course-card__meta-item" >
                <
                span > ⏱ < /span> {course.duration} <
                /span> <
                /div>

                <
                div className = "course-card__rating" >
                <
                StarRating rating = { course.rating }
                /> <
                span className = "course-card__rating-value" > { course.rating } < /span> <
                span className = "course-card__rating-count" > ({ course.reviews.toLocaleString() }) < /span> <
                /div>

                {
                    enrolled && ( <
                        div className = "course-card__progress" >
                        <
                        div className = "course-card__progress-bar" >
                        <
                        div className = "course-card__progress-fill"
                        style = {
                            { width: `${progress}%` } }
                        /> <
                        /div> <
                        span className = "course-card__progress-label" > { progress } % complete < /span> <
                        /div>
                    )
                }

                <
                div className = "course-card__footer" >
                <
                div className = "course-card__price" >
                <
                span className = "course-card__price-current" > $ { course.price } < /span> <
                span className = "course-card__price-original" > $ { course.originalPrice } < /span> <
                /div> <
                button
                className = "course-card__cta"
                onClick = { e => { e.stopPropagation();
                        navigate(`/courses/${course.id}`); } } >
                { enrolled ? 'Continue' : 'Enroll' } <
                /button> <
                /div> <
                /div> <
                /div>
            );
        };

        export default CourseCard;