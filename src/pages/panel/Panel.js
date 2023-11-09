import {Sidebar, Menu, MenuItem, SubMenu, useProSidebar} from "react-pro-sidebar";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ExitToApp from "@mui/icons-material/ExitToApp";
import TocIcon from '@mui/icons-material/Toc';
import TableViewIcon from '@mui/icons-material/TableView';
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import SummarizeIcon from '@mui/icons-material/Summarize';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import PeopleIcon from '@mui/icons-material/People';
import RecentActorsIcon from '@mui/icons-material/RecentActors';
import './Panel.css'
import {Helmet} from "react-helmet";
import {Link} from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import RememberMeIcon from '@mui/icons-material/RememberMe';
import TabletIcon from '@mui/icons-material/Tablet';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import DownloadingIcon from '@mui/icons-material/Downloading';
import { Divider } from '@mui/material';
import HubIcon from '@mui/icons-material/Hub';


export default function Panel({page}) {
    const {collapseSidebar, toggleSidebar, collapsed, toggled, broken, rtl} =
        useProSidebar();

    const toggle = () => {
        toggleSidebar();
        if (toggled) {
            collapseSidebar();
        } else {
            collapseSidebar();
        }
    };

    function findDonors(): boolean {
        let authorities = sessionStorage.getItem('authorities');
        if (authorities == null) return false;
        return authorities.includes('ROLE_DONOR');
    }

    function getBarName() {
        let firstName = sessionStorage.getItem("firstName");
        if (!firstName) return "";
        return firstName + ' ' + sessionStorage.getItem("lastName") + ' | ';
    }

    const shouldShowItems = !findDonors();
    return (
        <div id="app" style={({height: "100vh"}, {display: "flex", flexDirection: "row"})}>
            <Helmet>
                <meta charSet="utf-8"/>
                <title>داناک | پنل مدیریت</title>
            </Helmet>
            <Box id={'panelbox'}>
                <AppBar sx={{background: '#DCEDC8'}} position="static">
                    <Toolbar>
                        <Box sx={{flexGrow: 0}}>
                            <Tooltip title="Open settings">
                                <IconButton sx={{p: 0}}>
                                    <Avatar alt="Remy Sharp" src={require('../../assets/icons/profile/profile.png')}/>
                                </IconButton>
                            </Tooltip>
                            <Menu sx={{mt: '45px'}} id="menu-appbar"
                                  anchorOrigin={{vertical: 'top', horizontal: 'right',}} keepMounted
                                  transformOrigin={{vertical: 'top', horizontal: 'right',}}>
                            </Menu>
                        </Box>
                        <Typography id={'apptitle'} variant="h6" component="div" sx={{flexGrow: 1}}>
                            {getBarName()} پنل مدیریت کاربری
                        </Typography>

                    </Toolbar>
                </AppBar>
            </Box>
            <Sidebar id="sidebar" breakPoint="sm" transitionDuration={800} rtl={true}>
                {!broken && (
                    <Menu>
                        <MenuItem icon={<MenuOutlinedIcon/>} onClick={() => {
                            collapseSidebar();
                        }} style={{textAlign: "center"}}>
                            {" "}
                        </MenuItem>

                        <MenuItem icon={<HomeOutlinedIcon/>} component={<Link to="/desktop"/>}>داشبورد</MenuItem>
                        <MenuItem icon={<TocIcon/>}  component={<Link to="/desktop"/>} >فعالیت های کودکان
                        </MenuItem>
                        <MenuItem icon={<RememberMeIcon/>} component={<Link to="/tablet-users"/>}>کاربران تبلت</MenuItem>
                        <MenuItem icon={<TabletIcon/>} component={<Link to="/tablets"/>}>تبلت ها</MenuItem>
                        <SubMenu icon={<HubIcon/>} label={"مراکز"}>
                            <MenuItem icon={<GroupAddIcon/>} component={<Link to="/add-center"/>}>ثبت جدید</MenuItem>
                            <MenuItem icon={<RecentActorsIcon/>} component={<Link to="/list-center"/>}>مشاهده
                                لیست</MenuItem>
                        </SubMenu>
                        {shouldShowItems && <SubMenu icon={<PeopleIcon/>} label="مدیران مرکز">
                            <MenuItem icon={<GroupAddIcon/>} component={<Link to="/add-donor"/>}>ثبت جدید</MenuItem>
                            <MenuItem icon={<RecentActorsIcon/>} component={<Link to="/list-donor"/>}>مشاهده
                                لیست</MenuItem>
                        </SubMenu>}
                        <Divider style={{ height: '1px', background: 'gray' }} />
                        <MenuItem icon={<FormatListNumberedIcon/>} component={<Link to="/manual"/>}>راهنمای کاربری</MenuItem>
                        <MenuItem icon={<DownloadingIcon/>} component={<Link to="/download"/>}>دانلود آخرین نسخه</MenuItem>
                        <Divider style={{ height: '1px', background: 'gray' }} />
                        <MenuItem icon={<ExitToApp/>} component={<Link to="/logout"/>}>خروج از حساب</MenuItem>
                    </Menu>
                )}
            </Sidebar>
            <main id={'content'}>
                {page}
            </main>
        </div>
    );
}
