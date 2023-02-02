import {useEffect, useState} from 'react';
import Table from 'react-bootstrap/Table';
import axios from "axios";

export default function Counter(props) {


    const [tabletList, setTabletList] = useState([])

    useEffect(() => {
        refreshProjectList();
    }, [])

    function processTableData(tablets) {
        let res = [];
        console.log("tablets==>", tablets)
        tablets.forEach(tablet => {
            tablet.users.forEach(user => {
                user.activity.forEach(row =>
                    res.push(
                        {
                            tablet: tablet.tablet,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            listName: row.listName,
                            total: row.total,
                            completed: row.completed
                        }
                    )
                )
            })
        });
        console.log(res);
        return res;
    }

    function refreshProjectList() {
        axios.get('http://danakapp.org:8080/api/all-activities')
            .then(res => setTabletList(res.data))
            .catch(err => console.log(err))
    }

    return (
        <Table striped bordered hover>
            <thead>
            <tr>
                <th>#</th>
                <th>Tablet</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>List name</th>
                <th>Total</th>
                <th>Completed</th>
            </tr>
            </thead>
            <tbody>
            {
                processTableData(tabletList).map((row, idx) => (
                    <tr key={idx}>
                        <td>{idx+1}</td>
                        <td>{row.tablet}</td>
                        <td>{row.firstName}</td>
                        <td>{row.lastName}</td>
                        <td>{row.listName}</td>
                        <td>{row.total}</td>
                        <td>{row.completed}</td>
                    </tr>
                ))
            }
            </tbody>
        </Table>
    )
}