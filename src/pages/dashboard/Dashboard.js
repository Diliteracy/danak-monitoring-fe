import React, {useEffect, useState} from 'react';
import {Card, CardContent, Grid, Typography} from '@mui/material';
import {Bar} from 'react-chartjs-2';
import axios from 'axios';
import './Dashboard.css';
import RememberMeIcon from '@mui/icons-material/RememberMe';
import TabletIcon from '@mui/icons-material/Tablet';
import HubIcon from "@mui/icons-material/Hub";
import PersianDigitUtil from "../../lib/PersianDigitUtil";
import CustomSelect from "../../lib/CustomSelect";
import PersianDateUtil from "../../lib/PersianDateUtil";

// Your Chart.js and react-chartjs-2 should be correctly installed and imported.
// Chart.js uses canvas, so ensure you provide polyfills if you plan on
// supporting older browsers or running in certain test environments.

export default function Dashboard(props) {
    // State for the dashboard data from your API
    const [dashboardData, setDashboardData] = useState({"cards": []});
    const [center, setCenter] = useState(null);
    const [days, setDays] = useState({
        id: 30,
        label: ""
    });

    // State to manage the currently selected plot type
    const [plotType, setPlotType] = useState('');

    useEffect(() => {
        getDashboard();
        // Initialize your chart here as needed
    }, []);

    function getDashboard() {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/dashboard?days=30&centerId=`,
            headers: {
                Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`
            },
        }).then((res) => {
            setDashboardData({
                "cards": [
                    {
                        title: 'کاربران تبلت',
                        value: PersianDigitUtil.formatBigNumber(res.data.numberOfUsers),
                        icon: <RememberMeIcon fontSize="large"/>
                    },
                    {
                        title: 'تبلت ها',
                        value: PersianDigitUtil.formatBigNumber(res.data.numberOfTablets),
                        icon: <TabletIcon fontSize="large"/>
                    },
                    {
                        title: 'مراکز',
                        value: PersianDigitUtil.formatBigNumber(res.data.numberOfCenters),
                        icon: <HubIcon fontSize="large"/>
                    },
                ],
                "reports": formatReports(res.data.reports),
                "centers": res.data.centers
            })
        }).catch((err) => {
            console.log(err);
        });
    }

    function formatReports(reports) {
        if (!reports) return;

        const sortedReports = Object.keys(reports)
            .sort((a, b) => new Date(a) - new Date(b))
            .reduce((acc, key) => {
                acc[key] = reports[key];
                return acc;
            }, {});

        const reportDates = Object.keys(sortedReports).map((date) => {
                const persianDateObj = PersianDateUtil.getPersianDate(date);
                if (days.id === 360) {
                    return persianDateObj.month;
                }
                if (days.id === 7 || days.id === 3) {
                    return persianDateObj.dayWeek;
                }
                return persianDateObj.day;
            }
        );
        const reportCounts = Object.values(sortedReports);

        return {
            dates: reportDates,
            counts: reportCounts,
        };
    }


    const reportOptions = {
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    // Sample data to show in the Bar chart. You will replace this with your actual data
    const reportsChartData = {
        labels: dashboardData.reports ? dashboardData.reports.dates : [],
        datasets: [
            {
                label: 'تعداد گزارش های دریافتی',
                data: dashboardData.reports ? dashboardData.reports.counts : [],
                backgroundColor: 'rgba(104,159,56,0.4)',
                borderColor: '#00b09b',
                borderWidth: 3,
            },
        ],
    };
    const daysData = [
        {
            id: 360,
            label: "360 - سال گذشته"
        },
        {
            id: 30,
            label: "30 - سی روز گذشته"
        },
        {
            id: 15,
            label: "15 - پانزده روز گذشته"
        },
        {
            id: 7,
            label: "7 - هفته اخیر"
        },
        {
            id: 3,
            label: "3 - سه روز اخیر"
        }
    ]

    return (
        <div className="dashboard-container">
            <Grid container spacing={3}>
                {dashboardData.cards.map((item, index) => (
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
            <div className="chart-container">
                <div className="dashboard-select">
                    {dashboardData.centers &&
                        <CustomSelect
                            options={dashboardData.centers.map(item => ({
                                id: item.id,
                                label: `${item.name} ${item.country} - ${item.city}`
                            }))}
                            value={center}
                            onChange={setCenter}
                            label="نام مرکز"
                        />}
                </div>
                <div className="dashboard-select">
                    <CustomSelect
                        options={daysData}
                        value={days}
                        onChange={setDays}
                        label="بازه زمانی"
                    />
                </div>
                <Bar data={reportsChartData} options={reportOptions}/>
            </div>
        </div>
    );
}