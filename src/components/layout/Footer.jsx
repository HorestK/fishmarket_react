export default function Footer({className = ''}){
    return (
        <footer className={`py-4 px-3 border border-[#1B4332] m-3 rounded ${className}`}>
            <div className='mb-3 border-b border-[#1B4332] md:grid md:grid-cols-2 lg:grid-cols-4'>
                <div className='w-full mb-5'>
                    <span className='font-bold text-xs inline-block w-full mb-1'>КАТАЛОГ СНАСТЕЙ</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Удилища и спиннинги</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Безынерционные катушки</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Искусственные приманки</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Лески и плетеные шнуры</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Одежда и экипировка</span>
                </div>
                <div className='w-full mb-5'>
                    <span className='font-bold text-xs inline-block w-full mb-1'>ПОКУПАТЕЛЯМ</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Условия доставки</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Способы оплаты</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Гарантия и возврат</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>История заказов</span>
                </div>
                <div className='w-full mb-5'>
                    <span className='font-bold text-xs inline-block w-full mb-1'>ПУНКТ САМОВЫЗОВА</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>
                    <span className='font-bold'>Адрес:</span> г. Москва, ул. Рыболовная, д. 42, стр. 1
                </span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>
                    <span className='font-bold'>Часы работы:</span> Ежедневно с 09:00 до 21:00
                </span>
                </div>
                <div className='w-full mb-8'>
                    <span className='font-bold text-xs inline-block w-full mb-1'>ЛИЧНЫЙ КАБИНЕТ</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Вход для продавцов</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Разместить свои товары</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Правила модерации</span>
                    <span className='text-xs text-[#1B4332] inline-block w-full'>Связаться с администрацией</span>
                </div>
            </div>
            <span className='text-xs inline-block w-full'>© 2026 ИНТЕРНЕТ-МАГАЗИН «РЫБАЛКА». ВСЕ ПРАВА ЗАЩИЩЕНЫ</span>
        </footer>
    )
}