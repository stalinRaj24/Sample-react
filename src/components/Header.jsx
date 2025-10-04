function Header() {
    return (
        <header
        className='h-96 bg-cover bg-center flex items-center justify-center'
            style={{
                backgroundImage:"url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREooNbIgw1hJQa-Ah6e6PX6zWB1kIYNbXtyA&s')"
            }}
        >


            <h1 className='text-3xl font-bold text-white bg-gray-500/50 backdrop-blur-sm p-2 '>🚀Welcome To My Website</h1>
        </header>
    )
}


export default Header;