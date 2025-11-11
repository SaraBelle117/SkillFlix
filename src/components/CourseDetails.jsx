// CourseDetails - Author: Griffin Volquartsen

import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

function CourseDetails({ course: propCourse, onBack }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(propCourse);
    const [loading, setLoading] = useState(!propCourse);

    // If no propCourse provided, load from courses.json using the :id param
    useEffect(() => {
        if (propCourse) {
            setCourse(propCourse);
            return;
        }

        if (!id) return;

        (async () => {
            try {
                setLoading(true);
                const res = await fetch('/data/courses.json');
                if (!res.ok) throw new Error('Failed to load courses');
                const courses = await res.json();
                const found = courses.find(c => c.id === id);
                setCourse(found || null);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        })();
    }, [id, propCourse]);

    // Fallback for onBack when used in home
    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            navigate('/');
        }
    };

    // Course Not Found State 
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
                <div className="bg-gray-100 text-gray-800 p-8 rounded-xl shadow-lg w-full max-w-3xl">
                    <p className="text-center text-gray-600">Loading course details...</p>
                </div>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
                <div className="bg-gray-100 text-gray-800 p-8 rounded-xl shadow-lg w-full max-w-3xl">
                    <h2 className="text-2xl font-bold text-gray-900">Course not found.</h2>
                    <button onClick={handleBack} className="mt-4 text-rose-500 hover:text-rose-400">
                        ← Back to courses
                    </button>
                </div>
            </div>
        );
    }

    // Main Course Details View 
    return (
        
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            
            <div className="bg-gray-100 text-gray-800 p-8 rounded-xl shadow-lg w-full max-w-3xl">
                
                <button onClick={handleBack} className="mb-4 text-rose-500 hover:text-rose-400">
                    ← Back to courses
                </button>
                
                <h1 className="text-2xl font-bold mb-4 text-gray-900">{course.title}</h1>
                <p className="text-lg mb-2 text-gray-700">{course.instructor}</p>
                <p className="mb-4 text-gray-600">{course.description}</p>
                <p className="mb-2 text-gray-700">Duration: {course.duration}</p>
                <p className="text-xl font-bold mb-4 text-gray-900">${course.price}</p>

                <Link
                    to={`/course/${course.id}/enroll`}
                    state={{ course }}
                    className="inline-block bg-rose-600 hover:bg-rose-500 text-white px-6 py-2 rounded-md"
                >
                    Enroll
                </Link>
            </div>
        </div>
    );
}

export default CourseDetails;