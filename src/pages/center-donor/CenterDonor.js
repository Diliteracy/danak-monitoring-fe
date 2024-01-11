import './CenterDonor.css'
import React, {useEffect, useState} from "react";
import Button from "@mui/material/Button";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import DialogActions from "@mui/material/DialogActions";
import Dialog from "@mui/material/Dialog";
import axios from "axios";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import LinkIcon from '@mui/icons-material/Link';
import SaveIcon from "@mui/icons-material/Save";
import EditIcon from "@mui/icons-material/Edit";
import Table from "react-bootstrap/Table";

export default function CenterDonor(props) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [centerDonor, setDonorCenter] = useState([]);
    const [donors, setDonors] = useState([]);
    const [centers, setCenters] = useState([]);
    const [center, setCenter] = useState([]);
    const [donor, setDonor] = useState([]);

    useEffect(() => {
        refreshProjectList();
    }, []); // Fetch the data when the component mounts
    const handleDialogClose = () => {
        setDialogOpen(false);
    };
    const handleDialogConfirm = () => {
        if (centers.length <= 0 || donors.length <= 0 || center === 0 || donor === 0) return;
        const updatedRow = {
            center: {
                id: center
            },
            donor: {
                id: donor
            }
        };

        // Send a PATCH request to update the user's first name
        axios({
            method: 'post',
            url: `${process.env.REACT_APP_API_URL}/api/center-donors`,
            headers: {
                Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`,
                'Content-Type': 'application/json',
            },
            data: JSON.stringify(updatedRow),
        }).then((res) => {
            refreshProjectList();
        });
        setDialogOpen(false);
    };

    const handleDialogClick = () => {
        setCenter(0);
        setDonor(0);
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/centers`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        }).then(response => {
            setCenters(response.data);
            setDialogOpen(true);
        }).catch(error => {
            console.error('Error fetching data:', error);
        });
        axios({
            method: 'post',
            url: `${process.env.REACT_APP_API_URL}/api/donors/list?page=0&size=9999`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        }).then(response => {
            setDonors(response.data.content);
            setDialogOpen(true);
        }).catch(error => {
            console.error('Error fetching data:', error);
        });

    };
    function refreshProjectList() {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/center-donors-table`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                setDonorCenter(res.data);
            })
            .catch((err) => console.log(err));
    }

    return (<>
        <div className="material-box material-box-green">
            <h1>تخصیص مدیر به مرکز</h1>
        </div>
        <Button
            onClick={() => handleDialogClick()}
            variant="contained">اضافه کردن رابطه جدید</Button>
        <Table id="tablecontent" striped bordered hover>
            <thead>
            <tr>
                <th>#</th>
                <th>شناسه یکتای مرکز</th>
                <th>نام مرکز</th>
                <th>استان مرکز</th>
                <th>شهر یا روستای مرکز</th>
                <th>شناسه یکتای مدیر</th>
                <th>نام مدیر</th>
                <th>استان مدیر</th>
                <th>شهر مدیر</th>
            </tr>
            </thead>
            <tbody>
            {centerDonor.map((row, idx) => (
                <tr key={idx}>
                    <td>{row.id}</td>
                    <td>
                        {row.center.id}
                    </td>
                    <td>
                        {row.center.name}
                    </td>
                    <td>
                        {row.center.country}
                    </td>
                    <td>
                        {row.center.city}
                    </td>
                    <td>
                        {row.donor.id}
                    </td>
                    <td>
                        {row.donor.name}
                    </td>
                    <td>
                        {row.donor.country}
                    </td>
                    <td>
                        {row.donor.city}
                    </td>
                </tr>
            ))}
            </tbody>
        </Table>
        <Dialog open={dialogOpen} onClose={handleDialogClose}>
            <DialogTitle>رابطه جدید</DialogTitle>
            <DialogContent>
                <FormControl fullWidth margin="dense">
                    <InputLabel id="center-select-label">نام مرکز</InputLabel>
                    <Select
                        labelId="center-select-label"
                        id="center-select"
                        defaultValue={0}
                        label="تخصیص مرکز" // This should match the text of the input label
                        onChange={(event) => setCenter(event.target.value)}
                    >
                        {<MenuItem key={0} value={0}>انتخاب نشده</MenuItem>}
                        {centers.map(item => (
                            <MenuItem key={item.id} value={item.id}>{item.name} - {item.country} - {item.city}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
                    <LinkIcon style={{ margin: '8px' }} />

                <FormControl fullWidth margin="normal">
                    <InputLabel id="donor-select-label">نام مدیر</InputLabel>
                    <Select
                        labelId="donor-select-label"
                        id="donor-select"
                        defaultValue={0}
                        label="تخصیص متبرع"
                        onChange={(event) => setDonor(event.target.value)}
                    >
                        {<MenuItem key={0} value={0}>انتخاب نشده</MenuItem>}
                        {donors.map(item => (
                            <MenuItem key={item.id} value={item.id}>{item.user.firstName} {item.user.lastName} - {item.country} - {item.city}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleDialogConfirm} color="primary">
                    تایید
                </Button>
                <Button onClick={handleDialogClose} color="secondary">
                    لغو
                </Button>
            </DialogActions>
        </Dialog>
    </>);
}