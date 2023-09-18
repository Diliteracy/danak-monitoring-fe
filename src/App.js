import './App.css';
import TableView from './pages/activity-table/TableView';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route } from "react-router-dom";
import CardView from "./pages/activity-cards/CardView";
import Login from "./pages/login/Login";
import Panel from "./pages/panel/Panel";
import {useEffect} from "react";
import PrivateRoute from "./lib/AuthenticatedRoute";
import Logout from "./pages/logout/Logout";
import DownloadView from "./pages/download/DownloadView";
import ManualView from "./pages/manual/Manual";
function App() {

    useEffect(() => {
        window.process = {
            ...window.process,
        };
    }, []);
    return (
        <div className="App">
            <Routes>
                <Route path="/" element={<Login/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/panel" element={<PrivateRoute><Panel/></PrivateRoute>}/>
                <Route path="/desktop" element={<PrivateRoute><Panel page={<TableView/>}/></PrivateRoute>}/>
                <Route path="/mobile" element={<PrivateRoute><Panel page={<CardView/>}/></PrivateRoute>}/>
                <Route path="/logout" element={<Logout/>}/>
                <Route path="/download" element={<DownloadView/>}/>
                <Route path="/manual" element={<ManualView/>}/>
            </Routes>

        </div>
    );
}


export default App;