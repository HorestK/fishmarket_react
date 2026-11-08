import {useState} from "react";
import {createPortal} from "react-dom";
import NavMenu from "./NavMenu.jsx";

export default function BurgerMenu(){
    const [toggleMenu, setToggleMenu] = useState(false)

    return (
        <>
            <button type='button'
                    onClick={() => {setToggleMenu(!toggleMenu)}}
                    className='text-[#1B4332] text-6xl lg:hidden'
            >
                ☰
            </button>
            {toggleMenu && createPortal(<NavMenu/>, document.body)}
        </>
    )
}