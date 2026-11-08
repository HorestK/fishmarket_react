import {useCallback, useState} from "react";
import LogWindow from "../components/modal/LogWindow.jsx";
import RegWindow from "../components/modal/RegWindow.jsx";

export function useMenu(){
    const [openedNameModal, setOpenedNameModal] = useState(null)

    const close = useCallback(() => {setOpenedNameModal(null)}, [])
    const openLog = useCallback(() => {setOpenedNameModal('log')}, [])
    const openReg = useCallback(() => {setOpenedNameModal('reg')}, [])

    const renderModalWindow = () => {
        switch(openedNameModal){
            case 'log':
                return <LogWindow isOpen={true}
                                  onClose={close}
                                  openRegWindow={() => {setOpenedNameModal('reg')}}/>
            case 'reg':
                return <RegWindow isOpen={true}
                                  onClose={close}
                                  openLogWindow={() => {
                                      setOpenedNameModal('log')}
                                  }/>
            default:
                return null
        }
    }

    return {openedNameModal, renderModalWindow, openLog, openReg}
}