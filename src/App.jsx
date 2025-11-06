// App.jsx - Entry point for the SkillFlix application
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./Home";

function App(){
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Home />}/>

            </Routes>
        </Router>
    );
}

export default App;