import React from "react";
import { useState } from "react";
import './ToDoList.css';

function ToDoList() {

    const [listAct, setlistAct] = useState("")
    const [listDec, setlistDec] = useState("")
    const [listHead, setlistHead] = useState("")
    const [editMode, setEditMode] = useState(false);

    const [listdata, setlistdata] = useState([])

    function handleHead(e) {
        setlistHead(e.target.value)
        // console.log(e.target.value)
    }

    function handleAct(e) {
        setlistAct(e.target.value)
        // console.log(e.target.value)
    }
    function handleDec(e) {
        setlistDec(e.target.value)
        // console.log(e.target.value)
    }

    function addTolist(e) {
        const list_of_data = {
            getHead: listHead,
            getAct: listAct,
            getDec: listDec
        }
        setlistdata([...listdata, list_of_data])
        // console.log("Hi")
        setlistHead("")
        setlistAct("")
        setlistDec("")
    }

    function delete_items(del) {
        const rest_item = listdata.filter(item => {
            return (
                item.getHead !== del
            )
        })
        // console.log("Hi")
        setlistdata(rest_item)
    }

    function edit_items(item) {
        setlistAct(item.getAct);
        setlistDec(item.getDec);
        setlistHead(item.getHead);
        setEditMode(true);
    }

    function update_list(data_head){
        const update_data=listdata.find(item=>{
            return(
                item.getHead===data_head
            )
        })
        setEditMode(update_data)
    }
    return (

        <div className="container">
            <div className="todolist">
                <div className="heading">
                    <h2>To Do List Site</h2>
                </div>

                <div className="listdata">
                    <input type="text" placeholder="Heading"
                        value={listHead}
                        onChange={handleHead}>
                    </input>
                </div>

                <div className="listdata">
                    <input type="text" placeholder="Activity"
                        value={listAct}
                        onChange={handleAct}>
                    </input>
                </div>

                <div className="listdata">
                    <input type="text" placeholder="Activity Descriptions"
                        value={listDec}
                        onChange={handleDec}>
                    </input>
                </div>

                <div className="addList">
                    {
                    editMode ?  <button onClick={()=>update_list(handleHead)}>Update List</button>
                     : 
                    <button onClick={addTolist}>Add List</button>
                    }
                </div>

                {/* Table Creations */}
                <div className="table_list">
                    <table>
                        <thead>
                            <tr>
                                <th>SI.No</th>
                                <th>Head</th>
                                <th>Activity</th>
                                <th>Descriptions</th>
                                <th>Edit</th>
                                <th>Delete</th>
                            </tr>
                        </thead>

                        {<tbody>
                            {
                                listdata.map((item, index) => {
                                    return (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{item.getHead}</td>
                                            <td>{item.getAct}</td>
                                            <td>{item.getDec}</td>
                                            <td><button onClick={() => edit_items(item)}>Edit</button></td>
                                            <td><button onClick={() => delete_items(item.getHead)}>Delete</button></td>
                                        </tr>

                                    )
                                })
                            }
                        </tbody>}

                    </table>
                </div>

            </div>

        </div>
    )
}

export default ToDoList;