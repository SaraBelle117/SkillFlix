// App.jsx - Entry point for the SkillFlix application
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar.jsx";
import EnrollmentForm from "./components/EnrollmentForm.jsx"

function App(){
    return(
        <Router>
            <Navbar /> 
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/course/:id" element={<div className="text-white p-6">Course Details Page</div>}/>
                <Route path="/enroll" element={<EnrollmentForm />} />

            </Routes>
        </Router>
    );
}

export default App;