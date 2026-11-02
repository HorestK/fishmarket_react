import MenuButton from "./navigation/MenuButton.jsx";
import SearchBar from "./search/SearchBar.jsx";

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
                    <span className='text-2xl font-bold text-[#1B4332]'>● РЫБАЛКА</span>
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
                <MenuButton/>
                <div className='gap-1 hidden lg:flex'>
                    <button type='button'
                            className='text-[#1B4332] text-xs rounded py-2 px-4 hover:cursor-pointer'>
                        Избранное
                    </button>
                    <button type='button'
                            className='text-[#1B4332] text-xs rounded py-2 px-4 hover:cursor-pointer'>
                        Корзина
                    </button>
                    <button type='button'
                            className='text-[#1B4332] text-xs rounded py-2 px-4 hover:cursor-pointer'>
                        Войти
                    </button>
                </div>
            </div>
        </header>
    )
}