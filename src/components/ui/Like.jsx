import heart from '../../assets/heart.png'
import emptyHeart from '../../assets/empty_heart.png'
import {useEffect, useState} from "react";
import axios from "axios";
import {ROUTES} from "../../routes/routes.js";
import {generatePath} from "react-router-dom";
import {useUserStore} from "../../stores/UserStore.js";

export default function Like({className = '', productId, isLiked}){
    const [currentIcon, setCurrentIcon] = useState(isLiked)
    const {user} = useUserStore()

    useEffect(() => {
        setCurrentIcon(isLiked)
    }, [isLiked]);

    const toggleLike = async (userId, productId) => {
        try{
            console.log(user);

            axios.defaults.withCredentials = true
            axios.defaults.withXSRFToken = true
            await axios.get(ROUTES.HOST + '/sanctum/csrf-cookie')
            const res = await axios.post(ROUTES.HOST_API
                + generatePath(ROUTES.LIKE_PRODUCT, {userId: userId, productId: productId}))
            setCurrentIcon(!currentIcon)

            console.log(res);
        }catch (e){
            console.error(e)
        }
    }

    return (
        <button type='button'
                 className='hover:cursor-pointer'>
            <img src={currentIcon ? heart : emptyHeart}
                 alt='Like'
                 className={`object-cover ${className}`}
                 onClick={() => {toggleLike(user.id, productId)}}
                 onMouseEnter={() => setCurrentIcon(!currentIcon)}
                 onMouseOut={() => setCurrentIcon(!currentIcon)}
            />
        </button>
    )
}