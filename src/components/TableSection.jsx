import React from 'react'

const tableheading = [
    {
        colname: "Avatar",
        icon: "👤"
    },
    {
        colname: "Name",
        icon: "📛"
    },
    {
        colname: "Status",
        icon: "✅"
    }
]

const tabledata = [
    {
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp1OCec3DIeK6WtQsoF2vuuWQOcdLUPux0iw&s",
        name: "Alice",
        status: "Active"
    },
    {
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmGr4Gi6HEXTyxgU42dZiKKrkfetcVBLcf8Q&s",
        name: "Bob",
        status: "InActive"
    }
]


function TableSection() {
    return (
        <div className='container mx-auto p-6'>
            <h1 className='text-2xl font-bold mb-4'>📓User Data</h1>
            <table className='border border-collapse min-w-full'>
                <thead>
                    <tr>

                        {tableheading.map((heading) => (
                            <th key={heading.colname}
                                className=' border border-gray-600 px-4 py-2 bg-gray-400'>
                                {heading.icon} {heading.colname}
                            </th>

                        ))}

                    </tr>
                </thead>

                <tbody>
                    {tabledata.map((user, index) => (
                        <tr key={index}>
                            <td className="border border-gray-300 px-4 py-2">
                                <img width={50}
                                height={50}
                                src={user.avatar}
                                alt="User Avatar"/>
                                 
                              
                            </td>
                            <td className="border border-gray-300 px-4 py-2">{user.name}</td>
                            <td className={`border border-gray-300 px-4 py-2 ${user.status == "Active" ?
                               `text-green-600` : `text-red-600` }` }>
                                {user.status}
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    )
}

export default TableSection
