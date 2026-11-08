import {useEffect, useState} from "react";
import Input from "../ui/Input.jsx";
import SubmitButton from "../ui/SubmitButton.jsx";
import {useUserStore} from "../../stores/UserStore.js";

export default function RegWindow({isOpen, onClose, openLogWindow}){
    const {
        user,
        handleUser,
        userReg
    } = useUserStore()

    useEffect(() => {
        document.documentElement.style.overflow = 'hidden'

        return () => {
            document.documentElement.style.overflow = 'auto'
        }
    }, [isOpen]);

    return (
        <>
            <div className='bg-black/50 w-full h-full fixed top-0 left-0 z-40' onClick={onClose}></div>
            <form onSubmit={(e) => {
                e.preventDefault()
                onClose?.()

                userReg()
            }}
                className='bg-white
                             rounded
                             h-[36vh]
                             w-full
                             absolute
                             top-[32vh]
                             z-50
                             p-5
                             md:w-[50vw]
                             md:left-[25vw]
                             md:h-[32vh]
                             md:top-[34vh]
                             lg:w-[30vw]
                             lg:left-[35vw]
                             xl:w-[20vw]
                             xl:left-[40vw]
                             '>
                <h1 className='text-xl font-bold mb-4'>РЕГИСТРАЦИЯ</h1>
                <Input className={'w-full mb-2'}
                       name='name'
                       value={user?.name || ''}
                       type='text'
                       onChange={handleUser}
                       placeholder='Имя...'/>
                <Input className={'w-full mb-4'}
                       name='email'
                       value={user?.email || ''}
                       type='email'
                       onChange={handleUser}
                       placeholder='Почта...'/>
                <Input className={'w-full mb-2'}
                       name='password'
                       value={user?.password || ''}
                       type='password'
                       onChange={handleUser}
                       placeholder='Пароль...'/>
                <Input className={'w-full mb-5'}
                       name='password_confirmation'
                       value={user?.password_confirmation || ''}
                       type='password'
                       onChange={handleUser}
                       placeholder='Подтверждение пароля...'/>
                <div className='w-full flex justify-center mb-3'>
                    <SubmitButton value='Продолжить'/>
                </div>
                <div className='w-full flex justify-center'>
                    <button type='button'
                            onClick={openLogWindow}
                            className='text-sky-600 text-xs hover:cursor-pointer'>
                        Вход
                    </button>
                </div>
            </form>
        </>
    )
}