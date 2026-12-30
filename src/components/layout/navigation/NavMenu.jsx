import NavLinkBar from "./NavLinkBar.jsx";
import {ROUTES} from "../../../routes/routes.js";
import NavButtonBar from "./NavButtonBar.jsx";
import {createPortal} from "react-dom";
import {useMenu} from "../../../hooks/useMenu.jsx";
import {useUserStore} from "../../../stores/UserStore.js";
import {useState} from "react";
import {generatePath} from "react-router-dom";

export default function NavMenu(){
    const {openedNameModal, renderModalWindow, openLog} = useMenu()
    const {user, userLogout} = useUserStore()
    const [isMenuOpen, setIsMenuOpen] = useState(true)

    const handleClose = () => {
        setIsMenuOpen(false)
    }

    return (
        <>
            {isMenuOpen && <nav className='w-full
                            bg-white
                            absolute
                            top-[78px]
                            z-30
                            border
                            flex
                            flex-1
                            flex-col
                            border-t-[#1B4332]
                            lg:hidden
                            '>
                {!user?.id && <NavButtonBar value={'Войти'} onClick={openLog}/>}
                {user?.id && <>
                    <NavLinkBar link={generatePath(ROUTES.USER_WISHLIST, {id: user?.id})}
                                value={'Избранное'}
                                onClick={handleClose}
                    />
                    <NavLinkBar link={ROUTES.PRODUCT_CART} value={'Корзина'} onClick={handleClose}/>
                </>}
                <NavLinkBar link={ROUTES.PRODUCT_INDEX} value={'Каталог'} onClick={handleClose}/>
                {user?.id && <NavButtonBar value={'Выйти'} onClick={userLogout}/>}
            </nav>}
            {openedNameModal && createPortal(renderModalWindow(), document.body)}
        </>
    );
}