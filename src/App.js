import './App.css';
import TableView from './pages/activity-table/TableView';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route } from "react-router-dom";
import CardView from "./pages/activity-cards/CardView";
import Login from "./pages/login/Login";
import Panel from "./pages/panel/Panel";

function App() {
    return (
        <div className="App">
            <Routes>
                <Route path="/" element={<Panel/>}/>
                <Route path="/login" element={<Login/>}/>
            </Routes>

        </div>
    );
}


export default App;