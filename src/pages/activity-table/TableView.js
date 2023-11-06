import React, {useEffect, useState, useRef} from 'react';
import Table from 'react-bootstrap/Table';
import axios from "axios";
import './TableView.css'
import Pagination from 'react-bootstrap/Pagination';
import {MDBCol, MDBIcon} from "mdbreact";
// import XLSX from 'xlsx';

export default function TableView(props) {


    const [userList, setUserList] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(100);
    const [totalPages, setTotalPages] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const tableRef = useRef(null);
    useEffect(() => {
        refreshProjectList();
    }, [currentPage, searchQuery]);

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

    function refreshProjectList() {
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_API_URL}/api/all-activities-page?page=${currentPage - 1}&size=${pageSize}&sort=ua.id,desc&search=${searchQuery}`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                setUserList(res.data.content);
                if (res.data.content.length < pageSize && !searchQuery) {
                    setTotalPages(1);
                } else {
// Calculate the total pages based on the number of items
// and the page size, and make sure it's at least 1
                    setTotalPages(Math.max(1, Math.ceil(res.data.totalElements / pageSize)));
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

    // function exportToExcel() {
    //     axios({
    //         method: 'get',
    //         url: `${process.env.REACT_APP_API_URL}/api/all-activities-page?search=${searchQuery}&page=0&size=99999`,
    //         headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
    //     })
    //         .then((res) => {
    //             const data = produceFlatDataForTable(listNameArray, res.data.content);
    //             const headers = listNameArray.map(
    //                 ([key, value]) => value.displayListName + '(' + value.total + ')'
    //             ).concat(['نام خانوادگی', 'نام', 'androidId', 'شماره کاربری']);
    //             const rows = data.map((row) => {
    //                 return row.columns.concat([row.lastName, row.firstName, row.androidId, row.tuId]);
    //             });
    //             const wb = XLSX.utils.book_new();
    //             const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
    //             XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    //             XLSX.writeFile(wb, 'user_data.xlsx');
    //         })
    //         .catch((err) => console.log(err));
    // }

    function findDonors(): boolean {
        let authorities = sessionStorage.getItem('authorities');
        if (authorities == null) return false;
        return authorities.includes('ROLE_DONOR');
    }

    const shouldShowItems = !findDonors();

    return (
        <>
            <div>
                {shouldShowItems && <MDBCol md="6">
                    <div className="input-group md-form form-sm form-1 pl-0">

                        <span className="input-group-text purple lighten-3" id="basic-text1">
                                 <MDBIcon className="text-white" icon="search" onClick={handleSearchSubmit}/>
                        </span>
                        <input
                            className="form-control my-0 py-1"
                            type="text"
                            placeholder="جست و جو در نام، نام خانوادگی و تبلت"
                            aria-label="Search"
                            value={searchQuery}
                            onChange={handleSearchChange}
                            onSubmit={handleSearchSubmit}
                        /><MDBIcon far icon="file-excel"/>
                        <button className="btn btn-primary" onClick={exportToExcel}>
                            💾 خروجی اکسل
                        </button>
                    </div>
                </MDBCol>}

            </div>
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
                    produceFlatDataForTable(listNameArray, userList).map((row, idx) => (
                        <tr key={idx}>
                            {
                                row.columns.map(column =>
                                    <td>{column}</td>
                                )
                            }
                            <td><a href={`/activity-progress?userId=${row.tuId}`}>{row.lastName}</a></td>
                            <td><a href={`/activity-progress?userId=${row.tuId}`}>{row.firstName}</a></td>
                            <td><a href={`/tablet-users?tabletId=${row.tabletId}`}>{row.identifier}</a></td>
                            <td><a href={`/tablet-users?tabletId=${row.tabletId}`}>{row.androidId}</a></td>
                            <td>{row.tuId}</td>
                        </tr>
                    ))
                }
                </tbody>
            </Table>
            {totalPages > 1 && (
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
        </>

    )


}