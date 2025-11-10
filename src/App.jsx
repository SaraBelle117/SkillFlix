// App.jsx - Entry point for the SkillFlix application
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar.jsx";
import EnrollmentForm from "./components/EnrollmentForm.jsx"
import PaymentConfirmation from "./components/PaymentConfirmation";

function App(){
    return(
        <Router>
            <Navbar /> 
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/course/:id" element={<CourseDetails />} />
                <Route path="/course/:id/enroll" element={<EnrollmentForm />} />
                <Route path="/course/:id/pay" element={<PaymentForm />} />
            </Routes>
        </Router>
    );
}

export default App;
