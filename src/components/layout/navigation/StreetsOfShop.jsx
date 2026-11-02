import mapImage from '../../../assets/map_shop.jpg'

export default function StreetsOfShop({className = ''}) {
    return (
        <div className={`
        px-8 
        py-6 
        m-3 
        border 
        border-[#1B4332] 
        rounded 
        lg:flex 
        lg:mx-auto 
        lg:w-[60%]
        lg:justify-between
        ${className}
        `}>
            <div>
                <div className='mb-3 w-full'>
                    <span className='text-xl font-bold text-[#1B4332] w-full inline-block'>АДРЕСА МАГАЗИНОВ</span>
                </div>
                <span className='text-xs text-[#1B4332] w-full inline-block mb-3'>г. Гродно, ул. Советская, 5-1</span>
                <div className='w-full mb-6 md:grid grid-cols-3 lg:block'>
                    <div className='w-full mb-3'>
                        <div className='w-full'>
                            <span className='font-bold w-full inline-block'>РЕЖИМ РАБОТЫ</span>
                            <span className='text-xs text-[#1B4332] w-1/2 inline-block'>
                            Пн - Пт: 10.00 - 17.00
                            Сб; Вс: выходной
                        </span>
                        </div>
                    </div>
                    <div className='w-full mb-3 md:flex md:justify-end lg:justify-start'>
                        <div className='w-[55%]'>
                            <span className='font-bold w-full inline-block'>ТЕЛЕФОН</span>
                            <span className='text-xs text-[#1B4332] w-full inline-block'>
                            +375 29 26-777-26<br/>
                            8 (0152) 60-10-88
                        </span>
                        </div>
                    </div>
                    <div className='w-full mb-5 md:flex md:justify-end lg:justify-start'>
                        <div className='w-1/3'>
                            <span className='font-bold w-full inline-block'>E-MAIL</span>
                            <span className='text-xs text-[#1B4332] w-full inline-block'>
                            admin@fish.by
                        </span>
                        </div>
                    </div>
                </div>
                <button type='button'
                        className='
                        text-[#1B4332]
                        border
                        border-[#1B4332]
                        rounded
                        py-3
                        px-5
                        text-xs
                        font-bold
                        mb-5
                        hover:text-white
                        hover:bg-[#1B4332]
                        hover:cursor-pointer
                        '
                >
                    НАПИСАТЬ СООБЩЕНИЕ
                </button>
            </div>
            <div className='w-full lg:w-[75%]'>
                <div className='w-full flex justify-end'>
                    <span className='text-xs font-bold w-full inline-block mb-3 lg:w-auto'>ПЕРЕЙТИ НА РАЗДЕЛ→</span>
                </div>
                <img src={mapImage}
                     alt="Shop's map"
                     className='object-cover w-full h-[30vh] lg:h-[380px]'
                />
            </div>
        </div>
    )
}