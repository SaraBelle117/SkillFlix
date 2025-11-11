// App.jsx - Entry point for the SkillFlix application
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar.jsx";
import CourseDetails from "./components/CourseDetails.jsx";
import EnrollmentForm from "./components/EnrollmentForm.jsx"
import PaymentConfirmation from "./components/PaymentConfirmation.jsx";

function App(){
    return(
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            <BrowserRouter>
            <Navbar /> 
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/course/:id" element={<CourseDetails />} />
                <Route path="/enroll" element={<EnrollmentForm/>} />
                <Route path="/course/:id/enroll" element={<EnrollmentForm />} />
                <Route path="/course/:id/pay" element={<PaymentConfirmation />} />
            </Routes>
        </BrowserRouter>

        </div>
    );
}

export default App;
