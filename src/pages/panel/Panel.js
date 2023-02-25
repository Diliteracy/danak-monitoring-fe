import './Panel.css'
import {Helmet} from "react-helmet";
import { Sidebar, Menu, MenuItem, SubMenu,useProSidebar } from 'react-pro-sidebar';
import {Link, Route, Routes} from 'react-router-dom';
import TableView from "../activity-table/TableView";
import CardView from "../activity-cards/CardView";
import Login from "../login/Login";

export default function Panel(props) {
    const { rtlSideBar } = useProSidebar();
    return (

            <>
                <Helmet>
                    <meta charSet="utf-8"/>
                    <title>داناک | پنل مدیریت</title>
                </Helmet>
                <Sidebar id="sidebar" rtl={true}>
                    <Menu id={'sidebarcontents'}>
                        <SubMenu label="فعالیت های کودکان">
                            <MenuItem component={<Link to="/desktop" />}>جدول  <i className="fa fa-envelope" aria-hidden="true"/>   </MenuItem>
                            <MenuItem component={<Link to="/mobile" />}><i className="fa fa-envelope" aria-hidden="true"/> کارت </MenuItem>
                        </SubMenu>

                    </Menu>
                </Sidebar>
                <main id={'content'}>
                    <Routes>
                        <Route path="/desktop" element={<TableView/>}/>
                        <Route path="/mobile" element={<CardView/>}/>
                    </Routes>
                </main>
            </>
    )
}