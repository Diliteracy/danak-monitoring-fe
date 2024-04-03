import axios from "axios";
import React, {useEffect, useState} from "react";
import Table from "react-bootstrap/Table";
import Pagination from "react-bootstrap/Pagination";
import Button from '@mui/material/Button';
import {useLocation, useNavigate} from "react-router-dom";
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import {MDBIcon} from "mdbreact";
import CustomSelect from "../../lib/CustomSelect";
import FormControl from "@mui/material/FormControl";

export default function Tablets(props) {
    const navigate = useNavigate();
    const [tabletList, setTabletList] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [firstPage, setFirstPage] = useState(true);
    const [lastPage, setLastPage] = useState(false);
    const [centers, setCenters] = useState([]);
    const [center, setCenter] = useState(null);

    const [selectedRow, setSelectedRow] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const centerId = queryParams.get('centerId');


    const [dialogOpen, setDialogOpen] = useState(false);

    function handleSearchChange(event) {
        setSearchQuery(event.target.value);
    }

    function handleSearchSubmit(event) {
        event.preventDefault();
        setCurrentPage(1);
    }

    const handleDialogClick = (row) => {
        setSelectedRow(row);
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/centers-panel?page=0&size=9999`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        }).then(response => {
            const updatedCenters = [{
                "id": 0,
                "name": "بدون مرکز"
            }
                , ...response.data]; // Add 'no center' item to the response data
            setCenters(updatedCenters);
            setDialogOpen(true);
        }).catch(error => {
            console.error('Error fetching data:', error);
        });

    };
    const handleDialogClose = () => {
        setDialogOpen(false);
    };

    const handleDialogConfirm = () => {
        setCenter(null);
        const updatedRow = {
            ...selectedRow, center: center.id === 0 ? null : {id: center.id}
        };

        // Send a put request to update the user's first name
        axios({
            method: 'put',
            url: `${process.env.REACT_APP_API_URL}/api/tablets/${selectedRow.id}`,
            headers: {
                Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`,
                'Content-Type': 'application/json',
            },
            data: JSON.stringify(updatedRow),
        }).then((res) => {
            getTabletLists(centerId);
        });
        setDialogOpen(false);
    };

    useEffect(() => {
        getTabletLists(centerId);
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

    function getTabletLists() {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/tablets-panel?page=${currentPage - 1}&size=${pageSize}&sort=id,desc&searchField.contains=${encodeURIComponent(searchQuery)}&${centerId ? `&centerId.equals=${centerId}` : ''}`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                setTotalPages(res.data.totalPages);
                setTabletList(res.data.content);
                setFirstPage(res.data.first);
                setLastPage(res.data.last);
            })
            .catch((err) => console.log(err));
    }

    let reduce = tabletList.reduce((sum, item) => sum + item.numberOfUsers, 0);
    console.log(reduce === 0)
    return (<>
        <div className="material-box material-box-green">
            <h1>لیست تبلت ها</h1>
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
        <Table id="tablecontent" className="material-table" striped bordered hover>
            <thead>
            <tr>
                <th>#</th>
                <th>Android ID</th>
                <th>شناسه داخلی</th>
                <th>مدل</th>
                <th>تعداد کاربران ثبت شده</th>
                <th>نام مرکز</th>
                <th></th>
                <th></th>
            </tr>
            </thead>
            <tbody>
            {
                tabletList.map((row, idx) => (
                    <tr key={idx}>
                        <td>{row.id}</td>
                        <td>{row.name}</td>
                        <td>{row.identifier}</td>
                        <td>{row.model}</td>
                        <td>{row.numberOfUsers}</td>
                        <td>{row.center ? (row.center.name + ' - ' + row.center.city + ' - ' + row.center.country) : ''}</td>
                        <td>{row.numberOfUsers > 0 &&
                            <Button
                                onClick={() => navigate(`/tablet-users?tabletId=${row.id}&aid=${row.name}&ide=${row.identifier ?? ''}`)}
                                variant="contained">مشاهده
                                کاربران</Button>}</td>
                        <td><Button className="history-button"
                                    onClick={() => handleDialogClick(row)}
                                    variant="contained">تخصیص به مرکز</Button>
                        </td>
                    </tr>
                ))
            }
            </tbody>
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
        <Dialog open={dialogOpen} onClose={handleDialogClose} fullWidth maxWidth="md">
            <DialogTitle>تخصیص مرکز</DialogTitle>
            <DialogContent>
                <FormControl fullWidth margin="dense">
                    <CustomSelect
                        options={centers.map(item => ({
                            id: item.id,
                            label: item.id === 0 ? item.name : `${item.name} ${item.country} - ${item.city}`
                        }))}
                        value={center}
                        onChange={setCenter}
                        label="تخصیص مرکز"
                    />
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