// App.jsx - Entry point for the SkillFlix application
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./components/Home";

function App(){
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/course/:id" element={<div className="text-white p-6">Course Details Page</div>}/>

            </Routes>
        </Router>
    );
}

export default App;
