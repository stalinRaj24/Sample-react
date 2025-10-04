import {
    FaHome,
    FaInfoCircle,
    FaServicestack,
    FaEnvelope
} from "react-icons/fa";

const navlink = [
    {
        name : "Home",
        icon : <FaHome />
    },
     {
        name : "About",
        icon : <FaInfoCircle />
    },
     {
        name : "Services",
        icon : <FaServicestack />
    },
     {
        name : "Contact Us",
        icon : <FaEnvelope />
    }
]

function Navbar() {
    return (

        <nav className='bg-green-300 p-2 ' style={{position:"sticky",top:0}}>

            <div className="mx-auto container flex  items-center justify-between">

                <h1 className='text-2xl font-bold'>🚀My Website</h1>
                <ul className='flex gap-7'>
                    {/* <li><a href="">
                        <FaHome />
                        Home
                    </a></li>
                    <li><a href="">
                        <FaInfoCircle />
                        About
                    </a></li>
                    <li><a href="">
                        <FaServicestack />
                        Services
                    </a></li>
                    <li><a href="">
                        < FaEnvelope />
                        Contact Us
                    </a></li> */}
                    {navlink.map((link,index) => (
                        <li key={index}>
                            <a className='flex items-center gap-2 hover:text-blue-500 cursor-pointer'>
                                {link.icon}
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

            </div>

        </nav>



    )

}

export default Navbar;