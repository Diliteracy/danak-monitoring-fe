import {useEffect, useState} from 'react';
import Table from 'react-bootstrap/Table';
import axios from "axios";
import './TableView.css'

export default function TableView(props) {


    const [userList, setUserList] = useState([])

    useEffect(() => {
        refreshProjectList();
    }, [])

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
            url: process.env.REACT_APP_API_URL + '/api/all-activities-by-user',
            headers: {Authorization: 'Bearer ' + sessionStorage.getItem('TOKEN')},
        }).then(res => setUserList(res.data))
            .catch(err => console.log(err))
    }

    const listNameArray = Array.from(processColumns(userList));

    function produceFlatDataForTable(listNameArray, users) {
        return users.map(user => {
            return {
                firstName: user.firstName,
                lastName: user.lastName,
                androidId: user.tabletName,
                columns: listNameArray.map(listName => {
                    let hits = user.userActivities
                        .find(activity => activity.listName.endsWith('.xml') ? activity.listName.slice(0, -4) === listName[0] : activity.listName === listName[0]);

                    if (!hits || hits.isEmpty) return 0
                    else return hits.completes
                })

            }
        });
    }

    return (
        <>
            <Table id={'tablecontent'} striped bordered hover>
                <thead>
                <tr>
                    {
                        listNameArray.map(
                            ([key, value]) => <th>{value.displayListName}({value.total})</th>
                        )
                    }
                    <th>نام خانوادگی</th>
                    <th>نام</th>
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
                            <td>{row.lastName}</td>
                            <td>{row.firstName}</td>
                            <td>{row.androidId}</td>
                            <td>{idx + 1}</td>
                        </tr>
                    ))
                }
                </tbody>
            </Table>
        </>

    )


}