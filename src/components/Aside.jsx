import React from 'react';
import { FaBook, FaReact, FaRocket } from "react-icons/fa";

const links = [
    {
        name: "Vite Documentation",
        icon: <FaBook />,
        href: "#"
    },
    {
        name: "React Guide",
        icon: <FaReact />,
        href: "#"
    },
    {
        name: "Future Trend",
        icon: <FaRocket />,
        href: "#"
    }
]
function Aside() {
    return (
        <aside className='container bg-gray-300 p-6 mx-auto w-full md:w-1/4 rounded'>
            <h1 className='font-bold text-2xl'>📌Related Link</h1>
            <ul className='space-y-2 mt-2'>
                {links.map((link) => (
                    <li>
                        <a href={link.href} 
                        className='flex items-center text-blue-500 hover:underline gap-1'>
                               {link.icon}
                               {link.name}
                        </a>
                    </li>
                ))}
            </ul>
        </aside>
    )
}

export default Aside
