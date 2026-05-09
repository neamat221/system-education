import { COURSES } from '../utils/constants';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
    async getCourses(filters = {}) {
        await delay(300);
        let courses = [...COURSES];
        if (filters.category && filters.category !== 'all') {
            courses = courses.filter(c => c.category === filters.category);
        }
        if (filters.level && filters.level !== 'All Levels') {
            courses = courses.filter(c => c.level === filters.level);
        }
        if (filters.search) {
            const q = filters.search.toLowerCase();
            courses = courses.filter(c =>
                c.title.toLowerCase().includes(q) ||
                c.instructor.toLowerCase().includes(q) ||
                c.tags.some(t => t.toLowerCase().includes(q))
            );
        }
        return courses;
    },

    async getCourseById(id) {
        await delay(200);
        return COURSES.find(c => c.id === parseInt(id)) || null;
    },

    async getFeaturedCourses() {
        await delay(200);
        return COURSES.filter(c => c.featured);
    },

    async enrollCourse(courseId, userId) {
        await delay(400);
        return { success: true, message: 'Successfully enrolled!' };
    },

    async getUserProgress(userId) {
        await delay(300);
        return {
            totalHours: 124,
            coursesCompleted: 3,
            currentStreak: 14,
            points: 2840,
            weeklyGoal: 70,
            weeklyProgress: 52,
            recentActivity: [
                { course: 'Advanced React & Next.js', lesson: 'Server Components Deep Dive', time: '2h ago', progress: 68 },
                { course: 'Python for Data Science', lesson: 'Model Evaluation Metrics', time: '1d ago', progress: 100 },
                { course: 'Blockchain & Web3', lesson: 'Smart Contract Security', time: '2d ago', progress: 45 },
            ],
        };
    },
};

export default api;