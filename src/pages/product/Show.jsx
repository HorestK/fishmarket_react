import {useProductStore} from "../../stores/ProductStore.js";
import {useEffect} from "react";
import {useParams} from "react-router-dom";
import defaultImage from '../../assets/Image-not-found.png'
import Button from "../../components/ui/Button.jsx";

export default function Show(){
    const {product, getProduct} = useProductStore()
    const {id} = useParams()

    useEffect(() => {
        getProduct(id)
    }, []);

    return (
        <div className='m-3'>
            <span className='inline-block mb-1'>
                {`ГЛАВНАЯ / КАТАЛОГ / ${product?.category?.name}`}
            </span>
            <div className='w-full flex justify-center mb-3'>
                <img src={product?.image || defaultImage}
                     alt='Product image'
                     className='object-cover w-[350px] h-[350px]'
                />
            </div>
            <h1 className='text-[#1B4332] font-bold text-2xl mb-2'>
                {product?.name?.toUpperCase()}
            </h1>
            {product?.stock > 0
                ? <span className='inline-block
                                   border
                                   border-[#1B4332]
                                   rounded
                                   px-2
                                   py-1
                                   text-xs
                                   font-bold
                                   text-[#1B4332]
                                   mb-3
                                  '
                >
                    {`● В НАЛИЧИИ НА СКЛАДЕ (${product?.stock} шт.)`}
                </span>
                : <span className='inline-block
                                   border
                                   border-[#1B4332]
                                   rounded
                                   px-2
                                   py-1
                                   text-xs
                                   font-bold
                                   text-[#1B4332]
                                   mb-3
                                  '>
                    {`● НЕТ В НАЛИЧИИ НА СКЛАДЕ`}
                </span>
            }
            <div className='border border-[#1B4332] rounded p-5'>
                <span className='w-full inline-block'>{product?.price}</span>
                <Button className=''>ДОБАВИТЬ В КОРЗИНУ</Button>
            </div>
        </div>
    )
}