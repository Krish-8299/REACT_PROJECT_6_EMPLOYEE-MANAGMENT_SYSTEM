const Table = ({ employees, handleDelete, handleUpdate }) => {
    return (
        <>
            <div className="relative overflow-x-auto shadow-xl sm:rounded-2xl my-16 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-900 dark:text-gray-300">
                        <tr>
                            <th scope="col" className="px-6 py-4">
                                Name
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Gender
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Salary
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Department
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Joining Date
                            </th>
                            <th scope="col" className="px-6 py-4 text-center">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employees.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-10 text-gray-500 dark:text-gray-400 font-medium">
                                        No Employee Available
                                    </td>
                                </tr>
                            ) : (
                                employees.map((emp) => {
                                    return (
                                        <tr
                                            className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150"
                                            key={emp.id}
                                        >
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                                                {emp.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                {emp.email}
                                            </td>
                                            <td className="px-6 py-4">
                                                {emp.gender}
                                            </td>
                                            <td className="px-6 py-4">
                                                {emp.salary}
                                            </td>
                                            <td className="px-6 py-4">
                                                {emp.department}
                                            </td>
                                            <td className="px-6 py-4">
                                                {emp.joiningDate}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-wrap gap-3 justify-center">
                                                    <button
                                                        className="px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 shadow-sm transition-colors duration-200"
                                                        onClick={() => handleDelete(emp.id)}
                                                    >
                                                        Delete
                                                    </button>

                                                    <button
                                                        className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 shadow-sm transition-colors duration-200"
                                                        onClick={() => handleUpdate(emp.id)}
                                                    >
                                                        Edit
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Table