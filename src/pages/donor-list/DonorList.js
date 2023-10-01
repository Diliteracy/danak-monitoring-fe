import './DonorList.css'
import Table from "react-bootstrap/Table";
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function DonorList(props) {
    const [userList, setUserList] = useState([])
    useEffect(() => {
        refreshProjectList();
    }, []); // Fetch the data when the component mounts
    function refreshProjectList() {
        axios({
            method: 'post',
            url: `${process.env.REACT_APP_API_URL}/api/donors/list?page=0&size=10`,
            headers: {Authorization: `Bearer ${sessionStorage.getItem('TOKEN')}`},
        })
            .then((res) => {
                setUserList(res.data.content);
            })
            .catch((err) => console.log(err));
    }

    return (<>
        <Table id="tablecontent" striped bordered hover>
            <thead>
            <tr>
                <th>#</th>
                <th>نام</th>
                <th>نام خانوادگی</th>
                <th>ایمیل</th>
                <th>کشور</th>
                <th>شهر</th>
                <th>کلمه کلیدی</th>
            </tr>
            </thead>
            <tbody>
            {userList.map((row, idx) => (
                <tr key={idx}>
                    <td>{row.id}</td>
                    <td>{row.user.firstName}</td>
                    <td>{row.user.lastName}</td>
                    <td>{row.user.login}</td>
                    <td>{row.country}</td>
                    <td>{row.city}</td>
                    <td>{row.name}</td>
                </tr>
            ))}
            </tbody>
        </Table>
    </>)
}