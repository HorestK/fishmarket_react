import BurgerMenu from "./navigation/BurgerMenu.jsx";
import SearchBar from "./search/SearchBar.jsx";
import {Link} from "react-router-dom";
import {ROUTES} from "../../routes/routes.js";
import DesktopMenu from "./navigation/DesktopMenu.jsx";

export default function Header({className='', ...props}){
    return (
        <header className={`
        w-full 
        h-20 
        border 
        border-[#1B4332] 
        flex  
        justify-between 
        px-4
        lg:justify-center
        lg:gap-3
        ${className}
        `}>
            <div className='flex items-center justify-between w-full lg:w-[95%]'>
                <div className='flex gap-10'>
                    <Link to={ROUTES.HOME} className='text-2xl font-bold text-[#1B4332]'>● РЫБАЛКА</Link>
                    <button type='button'
                            className='
                            text-white
                            text-xs
                            bg-[#1B4332]
                            rounded
                            px-3
                            hidden
                            hover:cursor-pointer
                            lg:block
                            '>
                        КАТАЛОГ
                    </button>
                    <SearchBar/>
                </div>
                <BurgerMenu/>
                <DesktopMenu/>
            </div>
        </header>
    )
}