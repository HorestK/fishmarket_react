import {useProductStore} from "../../stores/ProductStore.js";
import {useEffect} from "react";
import {useParams} from "react-router-dom";
import defaultImage from '../../assets/Image-not-found.png'
import Button from "../../components/ui/Button.jsx";
import Like from "../../components/ui/Like.jsx";

export default function Show(){
    const {product, getProduct} = useProductStore()
    const {id} = useParams()

    useEffect(() => {
        getProduct(id)
    }, []);

    return (
        <div className='m-3 w-auto xl:w-[75vw] xl:mx-auto'>
            <span className='inline-block mb-1'>
                {`ГЛАВНАЯ / КАТАЛОГ / ${product?.category?.name}`}
            </span>
            <div className='w-full lg:flex lg:gap-5'>
                <div className='w-[350px]
                                h-[350px]
                                flex
                                justify-start
                                mb-3
                                md:justify-start
                                md:w-[500px]
                                md:h-[450px]
                                lg:shrink-0'
                >
                    <img src={product?.image || defaultImage}
                         alt='Product image'
                         className='object-fill'
                    />
                </div>
                <div className='w-full'>
                    <h1 className='text-[#1B4332] font-bold text-2xl mb-2 w-1/2 md:w-1/3'>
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
                    <div className='border border-[#1B4332] rounded p-5 w-full md:flex md:gap-3 md:justify-between lg:max-w-[40vw]'>
                        <div className='w-auto flex '>
                            {product?.sale_price
                                ? <div className='w-auto'>
                                    <span className='inline-block text-xl line-through'>{product?.price + ' ₽'}</span><br/>
                                    <span className='inline-block mb-3 text-3xl text-[#1B4332] font-bold text-nowrap'>{product?.sale_price + ' ₽'}</span>
                                </div>
                                : <div className='w-auto'>
                                    <span className='inline-block mb-3 text-3xl text-[#1B4332] font-bold'>{product?.price + ' ₽'}</span>
                                </div>
                            }
                        </div>
                        <div className='w-auto md:flex md:gap-3 md:items-center lg:flex-wrap lg:justify-end'>
                            <Like className='w-[30px] h-[30px]'/>
                            <div className='w-full shrink-0 mb-3 md:w-auto md:mb-0'>
                                <Button className='text-xs font-bold py-3 px-6'>ДОБАВИТЬ В КОРЗИНУ</Button>
                            </div>
                            <div className='w-full shrink-0 md:w-auto'>
                                <Button className='text-xs font-bold py-3 px-6'>КУПИТЬ В ОДИН КЛИК</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}