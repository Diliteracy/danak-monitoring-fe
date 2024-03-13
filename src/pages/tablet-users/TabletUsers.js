import "./TabletUsers.css"
import axios from "axios";
import React, {useEffect, useState} from "react";
import Table from "react-bootstrap/Table";
import Pagination from "react-bootstrap/Pagination";
import {useLocation, useNavigate} from 'react-router-dom';
import Button from "@mui/material/Button";
import PersianDateUtil from "../../lib/PersianDateUtil";
import {MDBIcon} from "mdbreact";
import {Delete, History} from '@mui/icons-material'; // Import the icons you need
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
export default function TabletUsers(props) {
    const navigate = useNavigate();

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const tabletId = queryParams.get('tabletId');
    const androidId = queryParams.get('aid');
    const identifier = queryParams.get('ide');
    const [searchQuery, setSearchQuery] = useState('');

    const [tabletUserList, setTabletUserList] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [firstPage, setFirstPage] = useState(true);
    const [lastPage, setLastPage] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    // const todayFa =
    function handleSearchChange(event) {
        setSearchQuery(event.target.value);
    }

    function handleSearchSubmit(event) {
        event.preventDefault();
        setCurrentPage(1);
    }

    function formatDigits(number) {
        const digits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
        return String(number)
            .padStart(2, '0')
            .replace(/[0-9]/g, (digit) => digits[parseInt(digit)]);
    }

    function getDateFormat(uDate, option) {
        return new Intl.DateTimeFormat('fa-IR', option).format(uDate);
    }

    useEffect(() => {
        getTabletUsers(tabletId);
    }, [currentPage, searchQuery]); // Fetch the data when the component mounts

    ///////////////
    function handlePageChange(pageNumber) {
        setCurrentPage(pageNumber);
    }

    const pageItems = [];

    // Add the first page item
    pageItems.push(
        <Pagination.Item key={1} active={currentPage === 1} onClick={() => handlePageChange(1)}>
            {1}
        </Pagination.Item>
    );

    // Add the previous ellipsis if necessary
    if (currentPage > 3 && totalPages > 5) {
        pageItems.push(<Pagination.Ellipsis key="prev-ellipsis"/>);
    }

    // Add the pages between the first and last pages
    for (let page = Math.max(2, currentPage - 2); page <= Math.min(totalPages - 1, currentPage + 2); page++) {
        pageItems.push(
            <Pagination.Item key={page} active={currentPage === page} onClick={() => handlePageChange(page)}>
                {page}
            </Pagination.Item>
        );
    }

    // Add the next ellipsis if necessary
    if (totalPages - currentPage > 3 && totalPages > 5) {
        pageItems.push(<Pagination.Ellipsis key="next-ellipsis"/>);
    }

    // Add the last page item
    pageItems.push(
        <Pagination.Item key={totalPages} active={currentPage === totalPages}
                         onClick={() => handlePageChange(totalPages)}>
            {totalPages}
        </Pagination.Item>
    );

    /////////////

    function getTabletUsers(tabletId) {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/tablet-users-panel?page=${currentPage - 1}&size=${pageSize}&sort=id,desc&searchField.contains=${encodeURIComponent(searchQuery)}&${tabletId ? `&tabletId.equals=${tabletId}` : ''}`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                setTotalPages(res.data.totalPages);
                setTabletUserList(res.data.content);
                setFirstPage(res.data.first);
                setLastPage(res.data.last);
            })
            .catch((err) => console.log(err));
    }

    const handleDeleteConfirm = async () => {
        try {
            // Send DELETE request to the API endpoint
            await axios.delete(`${process.env.REACT_APP_API_URL}/api/tablet-user-archive/${deleteId}`, {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`
                }
            });

            // If the request is successful, remove the deleted row from the table
            setTabletUserList(prevData => prevData.filter(row => row.id !== deleteId));
            setDeleteId(null);
            setOpenDialog(false);
        } catch (error) {
            console.error('Error deleting record:', error);
            // Handle error
        }
    };

    const handleDeleteCancel = () => {
        setDeleteId(null);
        setOpenDialog(false);
    };

    return (<>
        <div className="material-box material-box-green">
            <h1>کاربران تبلت</h1>
        </div>
        <div className="input-group md-form form-sm form-1 pl-0">

                        <span className="input-group-text purple lighten-3" id="basic-text1">
                                 <MDBIcon className="text-white" icon="search" onClick={handleSearchSubmit}/>
                        </span>
            <input
                className="form-control my-0 py-1"
                type="text"
                placeholder="جست و جو در مدل، شناسه داخلی و Android ID"
                aria-label="Search"
                value={searchQuery}
                onChange={handleSearchChange}
                onSubmit={handleSearchSubmit}
            />
        </div>
        {androidId && <div className="material-box">
            <span>تبلت: <a
                href={`/tablet-users?tabletId=${tabletId}&aid=${androidId}&ide=${identifier ?? ''}`}>{androidId}</a></span>
            <br/>
            {
                identifier !== ''
                    ? <span>شناسه داخلی تبلت: <a href={`/tablet-users?tabletId=${tabletId}`}>{identifier}</a></span>
                    : <span>شناسه داخلی تبلت: تخصیص داده نشده!</span>
            }
        </div>}
        <Table id="tablecontent" className="material-table" striped bordered hover>
            <thead>
            <tr>
                <th>#</th>
                <th>نام</th>
                <th>نام خانوادگی</th>
                <th>تبلت</th>
                <th>شناسه داخلی</th>
                <th>تاریخ ایجاد</th>
                <th>زمان ایجاد</th>
                <th></th>
            </tr>
            </thead>
            <tbody>
            {
                tabletUserList.map((row, idx) => {
                    let persianDate = PersianDateUtil.getPersianDate(row.createTimeStamp);
                    return (
                        <tr key={idx}>
                            <td>{row.id}</td>
                            <td>{row.firstName}</td>
                            <td>{row.lastName}</td>
                            <td>{row.tablet.name}</td>
                            <td>{row.tablet.identifier}</td>
                            <td>{`${persianDate.year}/${persianDate.month}/${persianDate.day}`}</td>
                            <td>{`${persianDate.hours}:${persianDate.minutes}:${persianDate.seconds}`}</td>
                            <td>
                                <Button
                                    onClick={() => navigate(`/activity-progress?userId=${row.id}&name=${row.firstName}&lname=${row.lastName}&tid=${row.tablet.id}&aid=${row.tablet.name}&ide=${row.tablet.identifier ?? ''}`)}
                                    variant="contained"
                                >
                                    <History/>
                                </Button>
                                <Button
                                    className="history-button" // Apply the custom CSS class
                                    onClick={() => {
                                        setDeleteId(row.id);
                                        setOpenDialog(true);
                                    }}
                                    variant="contained"
                                >
                                    <Delete/>
                                </Button>
                            </td>
                        </tr>
                    );
                })
            }
            </tbody>
            <Dialog open={openDialog} onClose={handleDeleteCancel}>
                <DialogTitle>تایید حذف</DialogTitle>
                <DialogContent>
                    آیا اطمینان دارید از حذف این مورد؟
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDeleteCancel} color="primary">
                        خیر
                    </Button>
                    <Button onClick={handleDeleteConfirm} color="secondary">
                        پاک شود
                    </Button>
                </DialogActions>
            </Dialog>
        </Table>
        {!(firstPage === true && lastPage === true) && (
            <Pagination id={'pagination'} size="lg">
                <Pagination.First disabled={currentPage === 1} onClick={() => handlePageChange(1)}/>
                <Pagination.Prev disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}/>
                {pageItems}
                <Pagination.Next disabled={currentPage === totalPages}
                                 onClick={() => handlePageChange(currentPage + 1)}/>
                <Pagination.Last disabled={currentPage === totalPages}
                                 onClick={() => handlePageChange(totalPages)}/>
            </Pagination>
        )}
    </>);


}