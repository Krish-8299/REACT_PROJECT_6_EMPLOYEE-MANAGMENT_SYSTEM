import { useEffect, useState } from "react"
import { toast } from "react-toastify";

const Form = ({ setEmployees, employees, setIsEdit, setEditIdx, isEdit, editIdx }) => {
    const [input, setInput] = useState({
        name: "", email: "", salary: "", department: "", joiningDate: "", gender: ""
    })
    const [error, setError] = useState({})

    useEffect(() => {
        if (isEdit && editIdx) {
            const editEmployee = employees.find((emp) => emp.id === editIdx);
            setInput(editEmployee);
        }
    }, [isEdit, editIdx, employees]);

    const handleInput = (e) => {
        setInput({ ...input, [e.target.name || e.target.id]: e.target.value })
        setError({ ...error, [e.target.name || e.target.id]: false })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        let errorObj = {}
        const emailRgx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

        if (input.name.trim() === "") {
            errorObj.name = true
        }
        if (!emailRgx.test(input.email) || input.email.trim() === "") {
            errorObj.email = true
        }
        if (!input.salary || Number(input.salary) < 1000) {
            errorObj.salary = true
        }
        if (input.department.trim() === "") {
            errorObj.department = true
        }
        if (input.joiningDate.trim() === "") {
            errorObj.joiningDate = true
        }
        if (input.gender.trim() === "") {
            errorObj.gender = true
        }

        setError(errorObj)

        if (Object.keys(errorObj).length > 0) {
            return
        }

        if (isEdit) {
            const updatedEmployees = employees.map((emp) => {
                if (emp.id === editIdx) {
                    return { ...input, id: editIdx };
                } else {
                    return emp;
                }
            });

            setEmployees(updatedEmployees);
            setIsEdit(false);
            setEditIdx(null);

            toast.success("Employee Updated Successfully...")
        } else {
            setEmployees([
                ...employees,
                { ...input, id: Date.now() }
            ])

            toast.success("Employee Added Successfully...")
        }

        setInput({
            name: "", email: "", salary: "", department: "", joiningDate: "", gender: ""
        })
    }

    return (
        <>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                <h1 className="text-white text-center my-10 text-3xl tracking-wide bg-gradient-to-r from-indigo-500 to-purple-600 py-4 px-6">
                    Employee Management System
                </h1>
                <form className="max-w-2xl mx-auto p-8" noValidate onSubmit={handleSubmit}>
                    <div className="mb-5">
                        <label htmlFor="name" className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Name :</label>
                        <input type="text" id="name" className={`bg-gray-50 text-gray-900 text-sm rounded-lg block w-full p-3 border ${error.name
                            ? "border-red-500 focus:ring-red-500 focus:border-red-500 dark:border-red-500"
                            : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600"} dark:bg-gray-700 dark:placeholder-gray-400 dark:text-white transition-all duration-200`} placeholder="John Doe" value={input.name} onChange={handleInput} required />
                        <p className="mt-2 text-sm text-red-600 dark:text-red-500 font-medium">{error.name ? "Invalid Name...." : ""}</p>
                    </div>
                    <div className="mb-5">
                        <label htmlFor="email" className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Email :</label>
                        <input type="email" id="email" className={`bg-gray-50 text-gray-900 text-sm rounded-lg block w-full p-3 border ${error.email
                            ? "border-red-500 focus:ring-red-500 focus:border-red-500 dark:border-red-500"
                            : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600"} dark:bg-gray-700 dark:placeholder-gray-400 dark:text-white transition-all duration-200`} placeholder="john@gmail.com" value={input.email} onChange={handleInput} required />
                        <p className="mt-2 text-sm text-red-600 dark:text-red-500 font-medium">{error.email ? "Invalid Email...." : ""}</p>
                    </div>
                    <div className="mb-5">
                        <label className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Gender :</label>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center">
                                <input type="radio" id="male" name="gender" value="Male" onChange={handleInput} checked={input.gender === "Male"} className={`w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 focus:ring-indigo-500 dark:focus:ring-indigo-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600`} />
                                <label htmlFor="male" className="ms-2 text-sm font-medium text-gray-900 dark:text-white cursor-pointer">Male</label>
                            </div>
                            <div className="flex items-center">
                                <input type="radio" id="female" name="gender" value="Female" onChange={handleInput} checked={input.gender === "Female"} className={`w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 focus:ring-indigo-500 dark:focus:ring-indigo-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600`} />
                                <label htmlFor="female" className="ms-2 text-sm font-medium text-gray-900 dark:text-white cursor-pointer">Female</label>
                            </div>
                        </div>
                        <p className="mt-2 text-sm text-red-600 dark:text-red-500 font-medium">
                            {error.gender ? "Please select gender..." : ""}
                        </p>
                    </div>
                    <div className="mb-5">
                        <label htmlFor="salary" className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Salary :</label>
                        <input type="number" min="1000" id="salary" className={`bg-gray-50 text-gray-900 text-sm rounded-lg block w-full p-3 border ${error.salary
                            ? "border-red-500 focus:ring-red-500 focus:border-red-500 dark:border-red-500"
                            : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600"} dark:bg-gray-700 dark:placeholder-gray-400 dark:text-white transition-all duration-200`} value={input.salary} onChange={handleInput} required />
                        <p className="mt-2 text-sm text-red-600 dark:text-red-500 font-medium">{error.salary ? "Invalid Salary...." : ""}</p>
                    </div>
                    <div className="mb-5">
                        <label htmlFor="department" className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Department :</label>
                        <select id="department" value={input.department} onChange={handleInput} className={`bg-gray-50 text-gray-900 text-sm rounded-lg block w-full p-3 border ${error.department
                            ? "border-red-500 focus:ring-red-500 focus:border-red-500 dark:border-red-500"
                            : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600"} dark:bg-gray-700 dark:placeholder-gray-400 dark:text-white transition-all duration-200`} required >
                            <option value="">Select Department</option>
                            <option value="IT">IT</option>
                            <option value="Sales">Sales</option>
                            <option value="Finance">Finance</option>
                            <option value="Manager">Manager</option>
                        </select>
                        <p className="mt-2 text-sm text-red-600 dark:text-red-500 font-medium">
                            {error.department ? "Please select department..." : ""}
                        </p>
                    </div>
                    <div className="mb-5">
                        <label htmlFor="joiningDate" className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Joining Date :</label>
                        <input type="date" id="joiningDate" value={input.joiningDate} onChange={handleInput} className={`bg-gray-50 text-gray-900 text-sm rounded-lg block w-full p-3 border ${error.joiningDate
                            ? "border-red-500 focus:ring-red-500 focus:border-red-500 dark:border-red-500"
                            : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600"} dark:bg-gray-700 dark:text-white transition-all duration-200`} required />
                        <p className="mt-2 text-sm text-red-600 dark:text-red-500 font-medium">
                            {error.joiningDate ? "Please select joining date..." : ""}
                        </p>
                    </div>
                    <button type="submit" className={`text-white focus:ring-4 focus:outline-none font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-3 text-center shadow-lg transform transition hover:scale-[1.02] ${isEdit ? "green-btn" : "blue-btn"}`}>{isEdit ? "Update" : "Submit"}</button>
                </form>
            </div>
        </>
    )
}

export default Form