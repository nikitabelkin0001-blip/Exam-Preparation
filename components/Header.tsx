// @ts-nocheck
export default function Header() {
    return (
        <header className="w-full bg-white container mx-auto px-4">
            <div className="border-b border-gray-100 py-2">
                <div className="w-full mx-auto px-4 flex justify-between text-[12px] text-gray-500">
                    <div>Store Location: Lincoln-344, Illinois, Chicago, USA</div>
                    <div className="flex gap-4">
                        <span> Eng </span>
                        <span> USD </span>
                    </div>
                </div>
            </div>

            <div className="w-full mx-auto px-4 py-5 flex items-center justify-between gap-8">
                <div className="text-3xl font-bold flex items-center gap-2">
                    <img src="/Group.svg" alt="logo" />
                    <span className="text-gray-900">Ecobazar</span>
                </div>

                <form className="flex-1 max-w-2xl flex border border-gray-200 rounded-md ">
                    <div className="flex items-center px-4 bg-white w-full ">
                        <img src="/Search.svg" alt="search" />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full py-2 outline-none text-sm"
                        />
                    </div>
                    <button className="bg-green text-white px-6 py-2 hover: bg-green-700 hover:bg-[#101010] transition cursor-pointer group">
                        Search
                    </button>
                </form>

                <div className="text-2xl font-bold flex items-center gap-2">
                    <img src="/PhoneCall 1.svg" />
                    <span className="text-gray-900"> (219) 555-0114 </span>
                </div>
            </div>



            <nav className="bg-[#1a1a1a] text-white flex items-center h-14 font-sans text-sm">
                <div className="flex items-center h-full cursor-pointer group">
                    <div className="relative group">
                        {/* Кнопка или заголовок */}
                        <button className="bg-[#00b207] text-white h-14 w-14 flex items-center gap-2">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 14 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        {/* Выпадающий список */}
                        <div className="absolute left-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded shadow-xl 
                  invisible opacity-0 group-hover:visible group-hover:opacity-100 
                  transition-all duration-200 z-50">
                            <a href="#" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                                <img src="" alt="apple"/>
                                Fresh Fruit
                            </a>
                            <a href="#" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">Settings</a>
                            <div className="border-t border-gray-100"></div>
                        </div>
                    </div>

                    <div className="bg-[#333333] h-full px-5 flex items-center gap-3 hover:bg-[#404040] transition">
                        <span>All Categories</span>
                    </div>
                </div>

                <div className="flex items-center gap-6 px-8 flex-1 text-gray-300">
                    {['Home', 'Shop', 'Pages', 'Blog'].map((item) => (
                        <div key={item} className="flex items-center gap-1 cursor-pointer hover:text-white transition">
                            {item}
                        </div>
                    ))}
                    <a href="#" className="hover:text-white transition">About Us</a>
                    <a href="#" className="hover:text-white transition">Contact Us</a>
                </div>
            </nav>

        </header>
    );
}