import {Sidebar, Menu, MenuItem, SubMenu, useProSidebar} from "react-pro-sidebar";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import TocIcon from '@mui/icons-material/Toc';
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import WidgetsIcon from '@mui/icons-material/Widgets';
import './Panel.css'
import {Helmet} from "react-helmet";
import {Link, Route, Routes} from 'react-router-dom';
import TableView from "../activity-table/TableView";
import CardView from "../activity-cards/CardView";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';

function App() {
    const {collapseSidebar, toggleSidebar, collapsed, toggled, broken, rtl} =
        useProSidebar();

    const toggle = () => {
        toggleSidebar();
        if (toggled) {
            console.log(true);
            collapseSidebar();
        } else {
            console.log(false);
            collapseSidebar();
        }
    };

    return (
        <div
            id="app"
            style={({height: "100vh"}, {display: "flex", flexDirection: "row"})}
        >
            <Helmet>
                <meta charSet="utf-8"/>
                <title>داناک | پنل مدیریت</title>
            </Helmet>
            <Box id={'panelbox'} >
                <AppBar sx={{background: '#DCEDC8'}} position="static">
                    <Toolbar>
                        <Box sx={{ flexGrow: 0 }}>
                            <Tooltip title="Open settings">
                                <IconButton sx={{ p: 0 }}>
                                    <Avatar alt="Remy Sharp" src={require('../../assets/icons/profile/profile.png')} />
                                </IconButton>
                            </Tooltip>
                            <Menu
                                sx={{ mt: '45px' }}
                                id="menu-appbar"
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                            >
                            </Menu>
                        </Box>
                        <Typography id={'apptitle'} variant="h6" component="div" sx={{flexGrow: 1}}>
                            پنل مدیریت کاربری
                        </Typography>

                    </Toolbar>
                </AppBar>
            </Box>
            <Sidebar id="sidebar"
                     breakPoint="sm"
                     transitionDuration={800}
                     rtl={true}
            >
                {!broken && (
                    <Menu>
                        <MenuItem
                            icon={<MenuOutlinedIcon/>}
                            onClick={() => {
                                collapseSidebar();
                            }}
                            style={{textAlign: "center"}}
                        >
                            {" "}
                        </MenuItem>

                        <MenuItem icon={<HomeOutlinedIcon/>} component={<Link to="/desktop"/>}>داشبورد</MenuItem>
                        <SubMenu icon={<TocIcon/>} label="فعالیت های کودکان">
                            <MenuItem icon={<TocIcon/>} component={<Link to="/desktop"/>}>جدول</MenuItem>
                            <MenuItem icon={<WidgetsIcon/>} component={<Link to="/mobile"/>}>کارت</MenuItem>
                        </SubMenu>
                    </Menu>
                )}
            </Sidebar>
            <main id={'content'}>
                <Routes>
                    <Route path="/desktop" element={<TableView/>}/>
                    <Route path="/mobile" element={<CardView/>}/>
                </Routes>
            </main>
        </div>
    );
}

export default App;