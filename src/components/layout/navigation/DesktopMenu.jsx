import {ROUTES} from "../../../routes/routes.js";
import {generatePath, Link, useNavigate} from "react-router-dom";
import {useMenu} from "../../../hooks/useMenu.jsx";
import {createPortal} from "react-dom";
import {useUserStore} from "../../../stores/UserStore.js";
import {useProductStore} from "../../../stores/ProductStore.js";

export default function DesktopMenu(){
    const {openLog, renderModalWindow, openedNameModal} = useMenu()
    const {setProducts} = useProductStore()
    const {user, userLogout} = useUserStore()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await userLogout()
        setProducts([])
        navigate(ROUTES.HOME)
    }

    return (
        <>
            <div className='gap-1 hidden lg:flex'>
                {user?.id &&
                    <Link to={generatePath(ROUTES.USER_WISHLIST, {id: user.id})}
                          className='text-[#1B4332] text-xs rounded py-2 px-4 hover:cursor-pointer'>
                        Избранное
                    </Link>
                }
                {user?.id &&
                    <button type='button'
                            className='text-[#1B4332] text-xs rounded py-2 px-4 hover:cursor-pointer'>
                        Корзина
                    </button>
                }
                {user?.id &&
                    <button type='button'
                            onClick={handleLogout}
                            className='text-[#1B4332] text-xs rounded py-2 px-4 hover:cursor-pointer'>
                        Выйти
                    </button>
                }
                {!user?.id &&
                    <button type='button'
                            onClick={openLog}
                            className='text-[#1B4332] text-xs rounded py-2 px-4 hover:cursor-pointer'>
                        Войти
                    </button>
                }
            </div>
            {openedNameModal && createPortal(renderModalWindow(), document.body)}
        </>
    )
}