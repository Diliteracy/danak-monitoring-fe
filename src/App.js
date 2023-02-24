import './App.css';
import TableView from './TableView';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route } from "react-router-dom";
import CardView from "./CardView";
import Login from "./pages/login/Login";

function App() {
    return (
        <div className="App">
            <Routes>
                    <Route path="/" element={<Login/>}/>
                    <Route path="/desktop" element={<TableView/>}/>
                    <Route path="/mobile" element={<CardView/>}/>
                    <Route path="/login" element={<Login/>}/>
            </Routes>
        </div>
    );
}


export default App;