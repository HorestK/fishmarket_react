import ProductItem from "../../product/ProductItem.jsx";
import {useProductStore} from "../../../stores/ProductStore.js";
import {useEffect} from "react";
import {useUserStore} from "../../../stores/UserStore.js";

export default function PromotionsList({className = ''}){
    const {
        getProducts,
        products
    } = useProductStore()

    const {user} = useUserStore()

    useEffect(() => {
        const load = async () => {
            await getProducts({
                is_discounts: true
            });
        }

        load()
    }, [user?.id]);


    return (
        <div className={`ml-3 mb-3 lg:mx-auto lg:w-[60%] ${className}`}>
            <div className='border-b border-[#1B4332] pb-1 mb-5 '>
                <span className='text-[#1B4332] font-bold text-xl'>АКЦИИ</span>
            </div>
            <div className='flex gap-3 overflow-scroll overflow-y-hidden pb-3'>
                {products.map( (p) => <ProductItem key={p.id} product={p}/> )}
            </div>
        </div>
    )
}