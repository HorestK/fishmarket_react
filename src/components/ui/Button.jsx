export default function Button({children, className = ''}) {
    return (
        <button type='button'
                className={`border
                           border-[#1B4332]
                           rounded
                           text-[#1B4332]
                           font-bold
                           hover:bg-[#1B4332]
                           hover:text-white
                           hover:cursor-pointer
                           ${className}
                           `}>
            {children}
        </button>
    )
}