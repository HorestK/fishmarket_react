import defaultImage from '../../../assets/fishers_in_beach.jpg'

export default function AboutCompanyBanner({className = ''}) {
    return (
        <div className={`
        border 
        border-[#1B4332] 
        px-8 
        py-6 
        mx-3 
        my-3 
        rounded
        lg:w-[60%]
        lg:mx-auto
        md:flex
        md:justify-between
        ${className}
        `}>
            <div className='w-full md:w-[35%] lg:w-[40%]'>
                <h2 className='font-bold mb-3 text-xs inline-block w-full'>О КОМПАНИИ</h2>
                <h1 className='
            font-bold
            mb-3
            text-[#1B4332]
            text-xl
            leading-tight
            inline-block
            w-full
            md:text-2xl
            md:w-[60%]
            lg:w-full
            '>
                    ОНЛАЙН-ПЛАТФОРМА РЫБОЛОВНЫХ ТОВАРОВ «РЫБАЛКА»
                </h1>
                <p className='mb-10 text-xs leading-tight lg:mb-6'>Наша специализированная платформа объединяет
                    любителей и профессионалов рыбной ловли. Мы обеспечиваем
                    прямой доступ к широкому ассортименту проверенных снастей, качественных удилищ, экипировки и
                    аксессуаров. Мы являемся надежным связующим звеном между продавцами рыболовных товаров и
                    покупателями,
                    предоставляя удобные инструменты онлайн-торговли без навязчивой рекламы.</p>
                <p className='mb-10 text-xs font-bold text-[#1B4332] md:text-xl lg:text-xs lg:mb-6'>УДАЧНЫХ ПОКУПОК И ОТЛИЧНОГО КЛЕВА!</p>
                <button type='button'
                        className='
                    text-[#1B4332]
                    rounded
                    py-3
                    px-5
                    border
                    border-[#1B4332]
                    text-xs
                    font-bold
                    mb-5
                    hover:text-white
                    hover:bg-[#1B4332]
                    hover:cursor-pointer
                    '
                >
                    ПОДРОБНОСТИ
                </button>
            </div>
            <div className='flex justify-center w-full md:justify-start md:w-[420px] lg:w-[320px]'>
                <img src={defaultImage}
                     alt='Fishers in beach'
                     className='object-fill w-[320px] h-[320px] rounded-l-full rounded-tr-full md:w-[420px] md:h-[420px] lg:w-[320px] lg:h-[320px]'
                />
            </div>
        </div>
    )
}