import './App.css';
import TableView from './TableView';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route } from "react-router-dom";
import CardView from "./CardView";

function App() {
    return (
        <div className="App">
            <br/>
            <h1>Danak321 user activities</h1>
            <hr/>
            <Routes>
                    <Route path="/" element={<TableView/>}/>
                    <Route path="/desktop" element={<TableView/>}/>
                    <Route path="/mobile" element={<CardView/>}/>
            </Routes>
        </div>
    );
}


export default App;