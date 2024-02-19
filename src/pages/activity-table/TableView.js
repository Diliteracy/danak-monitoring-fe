import React, {useEffect, useState, useRef} from 'react';
import Table from 'react-bootstrap/Table';
import axios from "axios";
import './TableView.css'
import Pagination from 'react-bootstrap/Pagination';
import {MDBCol, MDBIcon} from "mdbreact";
import {FormControl, MenuItem, Select, Divider} from '@mui/material';
import '../../lib/RoleUtil'
import CustomSelect from "../../lib/CustomSelect";
// import XLSX from 'xlsx';

export default function TableView(props) {


    const [userList, setUserList] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(100);
    const [centerId, setCenterId] = useState('');
    const [centers, setCenters] = useState(null);
    const [totalPages, setTotalPages] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const tableRef = useRef(null);
    let initialDay = {
        id: 30,
        label: '',
    };
    const [days, setDays] = useState(initialDay);
    useEffect(() => {
        refreshProjectList(pageSize, centerId, days);
    }, [currentPage, searchQuery]);

    const daysData = [
        {
            id: 30,
            label: '30 - سی روز گذشته',
        },
        {
            id: 15,
            label: '15 - پانزده روز گذشته',
        },
        {
            id: 7,
            label: '7 - هفته اخیر',
        },
        {
            id: 3,
            label: '3 - سه روز اخیر',
        },
    ];


    function handlePageChange(pageNumber) {
        setCurrentPage(pageNumber);
    }

    const pageItems = [];

    pageItems.push(
        <Pagination.Item key={1} active={currentPage === 1} onClick={() => handlePageChange(1)}>
            {1}
        </Pagination.Item>
    );

    if (currentPage > 3 && totalPages > 5) {
        pageItems.push(<Pagination.Ellipsis key="prev-ellipsis"/>);
    }

    for (let page = Math.max(2, currentPage - 2); page <= Math.min(totalPages - 1, currentPage + 2); page++) {
        pageItems.push(
            <Pagination.Item key={page} active={currentPage === page} onClick={() => handlePageChange(page)}>
                {page}
            </Pagination.Item>
        );
    }

    if (totalPages - currentPage > 3 && totalPages > 5) {
        pageItems.push(<Pagination.Ellipsis key="next-ellipsis"/>);
    }

    pageItems.push(
        <Pagination.Item key={totalPages} active={currentPage === totalPages}
                         onClick={() => handlePageChange(totalPages)}>
            {totalPages}
        </Pagination.Item>
    );

    function processColumns(users) {
        let columns = new Map();
        users.forEach(user =>
            user.userActivities.forEach((userActivity, idx) => {
                    if (!columns.has(userActivity.listName) && !userActivity.listName.endsWith('.xml')) {
                        console.log(userActivity.listName)
                        columns.set(userActivity.listName, {
                            index: idx,
                            total: userActivity.totals,
                            displayListName: userActivity.displayListName
                        })
                    }
                }
            )
        )
        return columns;
    }

    function refreshProjectList(ps, cid, numberOfDays) {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/centers?page=0&size=9999`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                setCenters(res.data);
            })
            .catch((err) => console.log(err));

        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/all-activities-page?page=${currentPage - 1}&size=${ps}&sort=ua.id,desc&search=${searchQuery}&centerId=${cid}&days=${numberOfDays.id}`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                console.log('result back', ps)
                setUserList(res.data.content);
                if (res.data.content.length < ps && !searchQuery) {
                    setTotalPages(1);
                } else {
// Calculate the total pages based on the number of items
// and the page size, and make sure it's at least 1
                    setTotalPages(Math.max(1, Math.ceil(res.data.totalElements / ps)));
                }
            })
            .catch((err) => console.log(err));
    }

    function handleSearchChange(event) {
        setSearchQuery(event.target.value);
    }

    function handleSearchSubmit(event) {
        event.preventDefault();
        setCurrentPage(1);
    }

    const listNameArray = Array.from(processColumns(userList));

    function produceFlatDataForTable(listNameArray, users) {
        // Function to filter activities based on listName
        function filterActivities(activity, listName) {
            // Check if the activity's listName ends with '.xml'
            // If it does, compare the sliced listName; otherwise, compare directly
            return activity.listName.endsWith('.xml')
                ? activity.listName.slice(0, -4) === listName[0]
                : activity.listName === listName[0];
        }

        return users.map(user => {
            return {
                tuId: user.tabletUserId,
                tabletId: user.tabletId,
                firstName: user.firstName,
                lastName: user.lastName,
                androidId: user.tabletName,
                identifier: user.tabletIdentifier,
                columns: listNameArray.map(listName => {
                    let hits = user.userActivities.filter(activity => filterActivities(activity, listName));
                    if (hits.length === 0) return 0;
                    // Find the item with the greatest 'completes' value
                    return Math.max(...hits.map(hit => hit.completes));
                })

            }
        });
    }


    function exportToExcel() {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/all-activities-page?search=${searchQuery}&page=0&size=99999`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                const data = produceFlatDataForTable(listNameArray, res.data.content);
                let csvData = '';
                // Add column headers
                csvData += listNameArray.map(
                    ([key, value]) => value.displayListName + '(' + value.total + ')'
                ).join(',') + ',نام خانوادگی,نام,androidId,شماره کاربری\n';
                // Add data rows
                data.forEach((row) => {
                    csvData += row.columns.join(',') + `,${row.lastName},${row.firstName},${row.androidId},${row.tuId}\n`;
                });
                const blob = new Blob([csvData], {type: 'text/csv;charset=utf-8;'});
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', 'user_data.csv');
                link.click();
            })
            .catch((err) => console.log(err));
    }

    function findDonors(): boolean {
        let authorities = sessionStorage.getItem('authorities');
        if (authorities == null) return false;
        return authorities.includes('ROLE_DONOR');
    }


    return (
        <>
            <MDBCol md="6">
                <div className="searchContainer my-0 py-1">
                    <div className="input-group">
                        <input
                            className="form-control "
                            type="text"
                            placeholder="جست و جو در نام، نام خانوادگی و تبلت"
                            aria-label="Search"
                            value={searchQuery}
                            onChange={handleSearchChange}
                            onSubmit={handleSearchSubmit}
                        />
                        <span className="input-group-text purple lighten-3" id="basic-text1">
                          <MDBIcon className="text-white" icon="search" onClick={handleSearchSubmit}/>
                        </span>
                        <button className="btn btn-primary" onClick={exportToExcel}>
                            <MDBIcon far icon="file-excel"/>
                            <span>💾 خروجی اکسل</span>
                        </button>
                    </div>

                    <Divider className="divider" orientation="vertical" flexItem/>
                    {centers && (
                        <CustomSelect className="select"
                                      options={centers.map((item) => ({
                                          id: item.id,
                                          label: `${item.name} ${item.country} - ${item.city}`,
                                      }))}
                                      onChange={(item) => {
                                          if (!item) setCenterId('')
                                          else setCenterId(item.id);
                                          if (item)
                                              refreshProjectList(pageSize, item.id,days);
                                          else
                                              refreshProjectList(pageSize, '',days);
                                      }}
                                      label="نام مرکز"
                        />
                    )}
                    <Divider className="divider" orientation="vertical" flexItem/>
                    <CustomSelect className="select" options={daysData} value={days} onChange={(item) => {
                        if (item) setDays(item)
                        else setDays(initialDay);
                        if (item)
                            refreshProjectList(pageSize, centerId, item);
                        else
                            refreshProjectList(pageSize, centerId, initialDay);

                    }}
                                  label="بازه زمانی"/>
                    <Divider className="divider" orientation="vertical" flexItem/>
                </div>
            </MDBCol>

            <Table id="tablecontent" striped bordered hover ref={tableRef}>
                <thead>
                <tr>
                    {
                        listNameArray.map(
                            ([key, value]) => <th>{value.displayListName}({value.total})</th>
                        )
                    }
                    <th>نام خانوادگی</th>
                    <th>نام</th>
                    <th>شناسه داخلی</th>
                    <th>تبلت</th>
                    <th>#</th>
                </tr>
                </thead>
                <tbody>
                {
                    produceFlatDataForTable(listNameArray, userList).map((row, idx) => {
                        let activityProgressHref = `/activity-progress?userId=${row.tuId}&name=${row.firstName}&lname=${row.lastName}&tid=${row.tabletId}&aid=${row.androidId}&ide=${row.identifier ?? ''}`;
                        let tabletUsersHref = `/tablet-users?tabletId=${row.tabletId}&aid=${row.androidId}&ide=${row.identifier ?? ''}`;
                        return (
                            <tr key={idx}>
                                {
                                    row.columns.map(column =>
                                        <td>{column}</td>
                                    )
                                }
                                <td><a href={activityProgressHref}>{row.lastName}</a></td>
                                <td><a href={activityProgressHref}>{row.firstName}</a></td>
                                <td><a href={tabletUsersHref}>{row.identifier}</a></td>
                                <td><a href={tabletUsersHref}>{row.androidId}</a></td>
                                <td>{row.tuId}</td>
                            </tr>
                        );
                    })
                }
                </tbody>
            </Table>
            {
                totalPages > 1 && (
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around'}}>
                        <Pagination id={'pagination'} size="lg">
                            <Pagination.First disabled={currentPage === 1} onClick={() => handlePageChange(1)}/>
                            <Pagination.Prev disabled={currentPage === 1}
                                             onClick={() => handlePageChange(currentPage - 1)}/>
                            {pageItems}
                            <Pagination.Next disabled={currentPage === totalPages}
                                             onClick={() => handlePageChange(currentPage + 1)}/>
                            <Pagination.Last disabled={currentPage === totalPages}
                                             onClick={() => handlePageChange(totalPages)}/>
                        </Pagination>
                        <FormControl sx={{minWidth: 120}}>
                            <Select
                                value={pageSize}
                                onChange={e => {
                                    setPageSize(e.target.value);
                                    refreshProjectList(e.target.value, centerId,days);
                                }}
                                inputProps={{'aria-label': 'Select Page Size'}}
                            >
                                <MenuItem value={10}>10</MenuItem>
                                <MenuItem value={20}>20</MenuItem>
                                <MenuItem value={50}>50</MenuItem>
                                <MenuItem value={100}>100</MenuItem>
                            </Select>
                        </FormControl>
                    </div>
                )
            }
        </>


    )


}