import { Button } from 'antd'
import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router'
import { TodoContext } from '../contexts/syncTodo';

const InfoSyncContext = () => {
 
    const { id } = useParams();
    const navigate = useNavigate();

    const { todos } = useContext(TodoContext);

    const user = todos.find(u => u.id === Number(id));

  return (
    <>
      <div>
        <Button onClick={() => navigate(-1)}>Back</Button>
      </div>
      <div className='flex flex-col items-center justify-center gap-[10px] border p-4 w-60 h-60 mt-10 rounded-2xl'>
        <h1>{user?.name}</h1>
        <p className={user?.status ? "text-green-500" : "text-red-500"}>{user?.status ? "Active" : "Inactive"}</p>
      </div>
    </>
  )
}

export default InfoSyncContext