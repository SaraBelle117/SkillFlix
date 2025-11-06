// CourseDetails - Author: Griffin Volquartsen
import {useLocation, Link} from 'react-router-dom';

function CourseDetails() {
    
    // Getting Data
    const location = useLocation();

    // {} as a fallback incase state is empty
    const {course} = location.state || {};

    // A check incase the page is loaded without data
    if (!course) {
        return (
            <div>
                <h2>Course not found.</h2>
                <Link to="/">Go back to courses</Link>
            </div>
        );
    }

    //Displaying course details, Link to enroll might need to be updated later
    return (
     <div>
       <h1>{course.title}</h1>
       <p>{course.instructor}</p>

       <iframe src={course.videoURL} frameborder="0"></iframe>   

       <p>{course.description}</p>
       <p>Duration: {course.duration}</p>
       <p>${course.price}</p>



       <Link to="/enroll" state={{course: course}}>
       Enroll Now
       </Link>
     </div>
    );
}

export default CourseDetails;