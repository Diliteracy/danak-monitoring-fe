import axios from "axios";
import React, {useEffect, useState} from "react";
import Table from "react-bootstrap/Table";
import Pagination from "react-bootstrap/Pagination";
import Button from '@mui/material/Button';
import {useLocation, useNavigate} from "react-router-dom";

export default function Tablets(props) {
    const navigate = useNavigate();
    const [tabletList, setTabletList] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [firstPage, setFirstPage] = useState(true);
    const [lastPage, setLastPage] = useState(false);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const centerId = queryParams.get('centerId');

    useEffect(() => {
        getTabletLists(centerId);
    }, [currentPage]); // Fetch the data when the component mounts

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
            url: `${process.env.REACT_APP_API_URL}/api/tablets-panel?page=${currentPage - 1}&size=${pageSize}&sort=id,desc&centerId.equals=${centerId}`,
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
    console.log(reduce===0)
    return (<>
        <Table id="tablecontent" striped bordered hover>
            <thead>
            <tr>
                <th>#</th>
                <th>Android ID</th>
                <th>شناسه داخلی</th>
                <th>مدل</th>
                <th>تعداد کاربران ثبت شده</th>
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
                        <td>{row.numberOfUsers>0 && <Button  onClick={() => navigate(`/tablet-users?tabletId=${row.id}`)} variant="contained">مشاهده کاربران</Button>}</td>
                    </tr>
                ))
            }
            </tbody>
        </Table>
        {!(firstPage===true && lastPage===true) && (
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