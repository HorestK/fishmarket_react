export default function CategoryItem({className='', value}){
    return (
        <button type='button'
                className={`
                border 
                border-[#1B4332] 
                flex 
                items-center 
                justify-center 
                text-[#1B4332] 
                font-bold 
                text-xs 
                rounded 
                !w-[170px] 
                h-[70px] 
                shrink-0
                hover:text-white
                hover:bg-[#1B4332]
                hover:cursor-pointer
                ${className}
                `}
        >
            {value}
        </button>
    )
}