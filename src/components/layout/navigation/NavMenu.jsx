import NavLinkBar from "./NavLinkBar.jsx";
import {ROUTES} from "../../../routes/routes.js";
import NavButtonBar from "./NavButtonBar.jsx";
import {createPortal} from "react-dom";
import {useMenu} from "../../../hooks/useMenu.jsx";

export default function NavMenu(){
    const {openedNameModal, renderModalWindow, openLog} = useMenu()

    return (
        <>
            <nav className='w-full h-[200px] bg-white absolute top-[78px] z-30 border border-t-[#1B4332]'>
                <NavButtonBar value={'Войти'} onClick={openLog}/>
                <NavLinkBar link={ROUTES.PRODUCT_WISHLIST} value={'Избранное'}/>
                <NavLinkBar link={ROUTES.PRODUCT_CART} value={'Корзина'}/>
                <NavLinkBar link={ROUTES.PRODUCT_INDEX} value={'Каталог'}/>
            </nav>
            {openedNameModal && createPortal(renderModalWindow(), document.body)}
        </>
    );
}