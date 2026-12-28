import {useProductStore} from "../../stores/ProductStore.js";
import {useEffect} from "react";
import {useUserStore} from "../../stores/UserStore.js";
import ProductItem from "../../components/product/ProductItem.jsx";

export default function WishList(){
    const {
        products,
        getUserWishlist
    } = useProductStore()

    const {user} = useUserStore()

    useEffect(() => {
        getUserWishlist(user.id)
    }, [user.id]);

    return (
        <div className='m-3'>
            <h1 className='text-3xl text-[#1B4332] mb-3'>Избранное</h1>
            <div className='flex gap-3 flex-wrap'>
                {products?.map( (p) => <ProductItem key={p.id} product={p}/>)}
            </div>
        </div>
    )
}