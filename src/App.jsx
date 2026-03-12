import React, { useEffect, useState } from 'react'
import Form from './components/Form'
import Table from './components/Table'
import { toast, ToastContainer } from 'react-toastify'

const App = () => {
    const [employees, setEmployees] = useState([])
    const [isEdit, setIsEdit] = useState(false);
    const [editIdx, setEditIdx] = useState(null);

    useEffect(() => {
        setEmployees(JSON.parse(localStorage.getItem("employee")) || [])
    }, [])

    useEffect(() => {
        localStorage.setItem("employee", JSON.stringify(employees))
    }, [employees])

    const handleDelete = (id) => {
        let newEmp = employees.filter((emp) => emp.id !== id);
        setEmployees(newEmp);

        toast.error("Employee Deleted Successfully...");
    }

    const handleUpdate = (id) => {
        setIsEdit(true);
        setEditIdx(id);
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 p-4 sm:p-6 lg:p-8 transition-colors duration-300'>
            <ToastContainer 
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
            <div className="max-w-7xl mx-auto space-y-8">
                <Form setEmployees={setEmployees} employees={employees} setIsEdit={setIsEdit} setEditIdx={setEditIdx} isEdit={isEdit} editIdx={editIdx} />
                <Table employees={employees} handleDelete={handleDelete} handleUpdate={handleUpdate} />
            </div>
        </div>
    )
}

export default App