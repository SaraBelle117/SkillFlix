// CourseDetails - Author: Griffin Volquartsen
import {Link} from 'react-router-dom';
import PaymentConfirmation from './PaymentConfirmation';
function CourseDetails({ course, onBack }) {

    if (!course) {
        return (
            <div className="text-white">
                <h2>Course not found.</h2>
                <button onClick={onBack} className="text-rose-500 hover:text-rose-400">
                    Back to courses
                </button>
            </div>
        );
    }

    return (
        <div className="text-gray-800">
            <button onClick={onBack} className="mb-4 text-rose-500 hover:text-rose-400">
                ← Back to courses
            </button>
            <h1 className="text-2xl font-bold mb-4 text-gray-900">{course.title}</h1>
            <p className="text-lg mb-2 text-gray-700">{course.instructor}</p>
            <p className="mb-4 text-gray-600">{course.description}</p>
            <p className="mb-2 text-gray-700">Duration: {course.duration}</p>
            <p className="text-xl font-bold mb-4 text-gray-900">${course.price}</p>

            <Link 
                to="/enroll" 
                state={{course: course}}
                className="inline-block bg-rose-600 hover:bg-rose-500 text-white px-6 py-2 rounded-md"
            >
                Enroll Now
            </Link>
        </div>
    );
}

export default CourseDetails;