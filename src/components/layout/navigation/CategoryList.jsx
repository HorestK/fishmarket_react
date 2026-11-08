import CategoryItem from "./CategoryItem.jsx";

export default function CategoryList({className = '', ...props}){
    return (
        <div className={`ml-3 mb-3 lg:w-[60%] lg:mx-auto ${className}`}>
            <div className='border-b border-[#1B4332] pb-1 mb-5 '>
                <span className='text-[#1B4332] font-bold text-xl'>КАТЕГОРИИ</span>
            </div>
            <div className='flex gap-3 overflow-scroll pb-3 lg:overflow-auto 2xl:flex 2xl:justify-center'>
                <CategoryItem value='УДИЛИЩА'/>
                <CategoryItem value='КАТУШКИ'/>
                <CategoryItem value='ПРИМАНКИ'/>
                <CategoryItem value='ЛЕСКА И ШНУРЫ' className=' text-nowrap'/>
                <CategoryItem value='ЭКИПИРОВКА'/>
            </div>
        </div>
    )
}