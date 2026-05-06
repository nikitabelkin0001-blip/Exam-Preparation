// @ts-nocheck
export default function Header() {
    return (
        <header className="w-full bg-white">
            <div className="border-b border-gray-100 py-2">
                <div className="max-w-7xl mx-auto px-4 flex justify-between text-[12px] text-gray-500">
                    <div>Store Location: Lincoln-344, Illinois, Chicago, USA</div>
                    <div className="flex gap-4"> 
                       <span> Eng </span>
                       <span> USD </span>
                    </div>
                </div>                
            </div> 

            <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between gap-8">
                <div className="text-3xl font-bold flex items-center gap-2"> 
                   <img src="/Group.svg" alt="logo"/> 
                   <span className="text-gray-900">Ecobazar</span>
                </div>

                <div className="flex-1 max-w-2xl flex border border-gray-200 rounded-md ">
                    <div className="flex items-center px-4 bg-white w-full">
                       <img src ="/Search.svg" alt="search"/> 
                       <input 
                         type="text"
                         placeholder="Search"
                         className="w-full py-2 outline-none text-sm"
                        />
                    </div>
                    <button className="bg-green text-white px-6 py-2 hover: bg-green-700 transition">
                        Search
                    </button>
                </div>

                <div className="text-2xl font-bold flex items-center gap-2"> 
                    <img src="/PhoneCall 1.svg"/> 
                    <span className="text-gray-900"> (219) 555-0114 </span>
                </div>
            </div>

            <div> 
                
            </div>
        </header>
    );
}