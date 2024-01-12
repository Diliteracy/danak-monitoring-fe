import './ListCenter.css'
import Table from "react-bootstrap/Table";
import SaveIcon from "@mui/icons-material/Save";
import EditIcon from "@mui/icons-material/Edit";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import React, {useEffect, useState} from "react";
import axios from "axios";
import AlertUtil from "../../lib/AlertUtil";
import Button from "@mui/material/Button";
import {useNavigate} from "react-router-dom";

export default function ListCenter(props) {
    const navigate = useNavigate();
    const [centerList, setCenterList] = useState([])
    const [editingIndex, setEditingIndex] = useState(-1); // Track the index of the row being edited
    const [editedValue, setEditedValue] = useState(""); // Track the edited value
    const [state, setState] = useState({
        open: false,
        alertMessage: 'مشکلی در ثبت پیش آمد!',
        severity: 'error'
    });
    const {open, alertMessage,severity} = state;
    const handleClose = () => {
        setState({...state, open: false});
    };

    useEffect(() => {
        refreshProjectList();
    }, []); // Fetch the data when the component mounts
    function refreshProjectList() {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/centers-panel?page=0&size=9999`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                setCenterList(res.data);
            })
            .catch((err) => console.log(err));
    }
    // Handle editing when a user clicks on the cell
    const handleEditClick = (idx, value) => {
        setEditingIndex(idx);
        setEditedValue(value);
    };
    // Handle saving the edited value
    const handleSaveClick = (idx, entityId) => {
        // Prepare the updated user object
        const updatedUser = { id: entityId, name: editedValue };

        // Send a PATCH request to update the user's first name
        axios({
            method: 'patch',
            url: `${process.env.REACT_APP_API_URL}/api/centers/${updatedUser.id}`,
            headers: {
                Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`,
                'Content-Type': 'application/json',
            },
            data: JSON.stringify(updatedUser),
        })
            .then((res) => {
                setState({
                    open: true,
                    alertMessage: AlertUtil.getAlertMessage(res.status),
                    severity: 'success'
                });
                const updatedCenterList = [...centerList];
                updatedCenterList[idx].name = editedValue;
                setCenterList(updatedCenterList);

                // Reset the editing state
                setEditingIndex(-1);
            })
            .catch((error) => {
                setState({
                    open: true,
                    alertMessage: AlertUtil.getAlertMessage(error.response.status),
                    severity: 'error'
                });
            });
    };
    return (<>
        <div className="material-box material-box-green">
            <h1>لیست مراکز</h1>
        </div>
        <Table id="tablecontent" striped bordered hover>
            <thead>
            <tr>
                <th>#</th>
                <th>نام</th>
                <th>استان</th>
                <th>شهر یا روستاOption 1</th>
                <th>تعداد تبلت</th>
                <th></th>
                <th></th>
            </tr>
            </thead>
            <tbody>
            {centerList.map((row, idx) => (
                <tr key={idx}>
                    <td>{row.id}</td>
                    <td>
                        {editingIndex === idx ? (
                            <input
                                type="text"
                                value={editedValue}
                                onChange={(e) => setEditedValue(e.target.value)}
                            />
                        ) : (
                            row.name
                        )}
                    </td>
                    <td>{row.country}</td>
                    <td>{row.city}</td>
                    <td>{row.tabletCount}</td>
                    <td>{row.tabletCount>0 && <Button  onClick={() => navigate(`/tablets?centerId=${row.id}`)} variant="contained">مشاهده تبلت‌ها</Button>}</td>
                    <td>
                        {editingIndex === idx ? (
                            <button onClick={() => handleSaveClick(idx,row.id)}><SaveIcon /></button>
                        ) : (
                            <button onClick={() => handleEditClick(idx, row.name)}><EditIcon /></button>
                        )}
                    </td>
                </tr>
            ))}
            </tbody>
        </Table>
        <Snackbar
            anchorOrigin={{vertical: 'bottom', horizontal: 'left'}}
            open={open}
            onClose={handleClose}
            key={'bottom' + 'left'}
        >
            <Alert onClose={handleClose} severity={severity} sx={{width: '100%'}}>
                {alertMessage}
            </Alert>
        </Snackbar>
    </>);

}