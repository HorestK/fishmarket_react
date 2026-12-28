export default function NavButtonBar({value, onClick}) {
    return (
        <button type='button'
                onClick={onClick}
                className={`w-full 
                          h-[50px]
                          border 
                          border-t-0
                          border-b-[#1B4332] 
                          text-[#1B4332] 
                          text-xs
                          flex
                          items-center
                          justify-center
                          font-bold
                          hover:bg-[#1B4332]
                          hover:text-white
                          hover:cursor-pointer
                          `}>
                {value.toUpperCase()}
        </button>
    )
}