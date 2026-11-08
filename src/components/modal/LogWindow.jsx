import {useEffect, useState} from "react";
import Input from "../ui/Input.jsx";
import SubmitButton from "../ui/SubmitButton.jsx";
import {useUserStore} from "../../stores/UserStore.js";
import {useProductStore} from "../../stores/ProductStore.js";

export default function LogWindow({isOpen, onClose, openRegWindow}){
    const {
        handleUser,
        user,
        userLog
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

                userLog()
            }}
                  className='bg-white
                               rounded
                               h-[30vh]
                               w-full
                               absolute
                               top-[35vh]
                               z-50
                               p-5
                               md:w-[50vw]
                               md:left-[24vw]
                               md:h-[25vh]
                               md:top-[38vh]
                               lg:w-[30vw]
                               lg:left-[35vw]
                               xl:w-[20vw]
                               xl:left-[40vw]
                               '>
                <h1 className='text-xl font-bold mb-4'>ВХОД</h1>
                <Input className={'w-full mb-2'}
                       name='email'
                       value={user?.email || ''}
                       type='email'
                       onChange={handleUser}
                       placeholder='Почта...'/>
                <Input className={'w-full mb-5'}
                       name='password'
                       value={user?.password || ''}
                       type='password'
                       onChange={handleUser}
                       placeholder='Пароль...'/>
                <div className='w-full flex justify-center mb-3'>
                    <SubmitButton value='Войти'/>
                </div>
                <div className='w-full flex justify-center'>
                    <button type='button'
                            onClick={openRegWindow}
                            className='text-sky-600 text-xs hover:cursor-pointer'>
                        Регистрация
                    </button>
                </div>
            </form>
        </>
    )
}