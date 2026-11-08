import defaultImage from '../../../assets/fisher_on_boat.jpg'

export default function BannerCatalog({className = '', ...props}){
    return (
        <div className={`
        relative 
        w-full 
        h-[200px] 
        overflow-hidden 
        md:h-[420px] 
        ${className}
        `}>`
            <img src={defaultImage}
                 alt='Banner image'
                 className='
                 object-cover
                 w-full
                 h-full
                 scale-175
                 -translate-x-8
                 -translate-y-6
                 md:-translate-x-[60px]
                 md:-translate-y-[60px]
                 lg:scale-100
                 lg:-translate-x-0
                 '
            />
            <div className='absolute inset-4 z-10 w-full md:w-full md:flex md:items-center md:ml-6 lg:justify-center'>
                <div className='w-[60%] md:w-[40%]'>
                    <h1 className='text-white font-bold text-xl leading-tight mb-4 md:mb-10 md:text-4xl lg:w-[60%]'>
                        ПРОФЕССИОНАЛЬНЫЕ СНАСТИ
                    </h1>
                    <p className='text-xs text-white leading-tight mb-4 md:mb-10 md:text-xl'>
                        Профессиональный подход - ключ
                        к хорошому улову! Выгодные предложения только у нас!
                    </p>
                    <button type='button'
                            className='
                            bg-[#1B4332]
                            text-white
                            text-xs
                            px-2
                            py-3
                            w-[200px]
                            leading-none
                            rounded
                            hover:cursor-pointer
                            md:text-xl
                            md:w-[300px]
                            md:py-4
                            '>
                        В КАТАЛОГ СПИННИНГОВ
                    </button>
                </div>
            </div>
        </div>
    )
}