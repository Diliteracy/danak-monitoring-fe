import React, {useEffect, useState} from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';
import './Dashboard.css';
import RememberMeIcon from '@mui/icons-material/RememberMe';
import TabletIcon from '@mui/icons-material/Tablet';
import AssessmentIcon from '@mui/icons-material/Assessment';
import axios from "axios";
import PersianDigitUtil from "../../lib/PersianDigitUtil";
import HubIcon from "@mui/icons-material/Hub";


export default function Dashboard(props) {
    useEffect(() => {
        getDashboard();
    }, []);
    const [dashboardData, setDashboardData] = useState([])

    function getDashboard() {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/dashboard`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                console.log(res);
                setDashboardData(
                    [
                        { title: 'کاربران تبلت', value: PersianDigitUtil.formatBigNumber(res.data.numberOfUsers), icon: <RememberMeIcon fontSize="large" /> },
                        { title: 'تبلت ها', value: PersianDigitUtil.formatBigNumber(res.data.numberOfTablets), icon: <TabletIcon fontSize="large" /> },
                        { title: 'مراکز', value: PersianDigitUtil.formatBigNumber(res.data.numberOfCenters), icon: <HubIcon fontSize="large" /> },
                    ]
                )
            })
            .catch((err) => console.log(err));
    }


    return (
        <div className="dashboard-container">
            <Grid container spacing={3}>
                {dashboardData.map((item, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h6" component="div" className="card-title">
                                    {item.title}
                                </Typography>
                                <div className="card-content">
                                    <div className="icon-container">{item.icon}</div>
                                    <Typography variant="h4" component="div" className="card-value">
                                        {item.value}
                                    </Typography>
                                </div>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>


        </div>
    );
}
