import React, { useContext, useState } from "react";
import { Button, Checkbox, Input, Modal } from "antd";
import { Link } from "react-router";
import { TodoContext } from "../contexts/syncTodo";


const Todo = () => {
  const { todos, addTodo, deleteTodo, editTodo, toggleStatus } = useContext(TodoContext);

  const [openAdd, setOpenAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStatus, setNewStatus] = useState(false);

  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editStatus, setEditStatus] = useState(false);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("all");

  const handleAdd = () => {
    addTodo(newName, newStatus);
    setOpenAdd(false);
    setNewName("");
    setNewStatus(false);
  };

const handleEdit = () => {
  if (editId !== null) {
    editTodo(editId, editName, editStatus); 
    setOpenEdit(false);
    setEditId(null);
    setEditName("");
    setEditStatus(false);
  }
};


  const filteredData = todos
  .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
  .filter((item) => {
    if(selected === "active") return item.status === true;
    if(selected === "inactive") return item.status == false;
    return true;
  }) 

  return (
    <>
     <main>
        <div className='flex items-center justify-between mb-5'>
            <Button onClick={() => setOpenAdd(true)}>Add User</Button>
            <Input placeholder='Search...' onClick={(e) => setSearch(e.target.value)} />
            <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
            </select>
        </div>
        <section className='flex flex-wrap items-center justify-center gap-[20px]'>
            {
                filteredData.map((e) => {
                   return (
                    <div key={e.id} className='flex flex-col items-center border w-70 h-70 rounded-[10px] justify-center gap-[10px]'>
                        <h1>{e.name}</h1>
                  <p className={e.status ? "text-green-500" : "text-red-500"}>{e.status ? "Active" : "Inactive"}</p>
                            <div className='flex items-center gap-[10px]'>
                                <Button onClick={() => deleteTodo(e.id)}>Delete</Button>
                                <Button onClick={() => {
                                    setOpenEdit(true);
                                    setEditId(e.id);
                                    setEditName(e.name);
                                    setEditStatus(e.status)
                                }}>Edit</Button>
                                <Checkbox checked={e.status} onChange={() => toggleStatus(e.id)} />
                                <Link to={`/infoSyncContext/${e.id}`}>
                                  <Button>Info</Button>
                                </Link>
                            </div>   
                    </div>
                   )
                })
            }
        </section>
     </main>

     <Modal 
       title={"Add USer"}
       open={openAdd}
       onOk={handleAdd}
       onCancel={() => setOpenAdd(false)}
     >
        <Input placeholder='Name' value={newName} onChange={(e) => setNewName(e.target.value)} />
        <Checkbox checked={newStatus} onChange={(e) => setNewStatus(e.target.checked)} />
     </Modal>

     <Modal 
       title={"Edit USer"}
       open={openEdit}
       onOk={handleEdit}
       onCancel={() => setOpenEdit(false)}
     >
        <Input placeholder='Name' value={editName} onChange={(e) => setEditName(e.target.value)} />
        <Checkbox checked={editStatus} onChange={(e) => setEditStatus(e.target.checked)} />
     </Modal>
    </>
  );
};

export default Todo;
