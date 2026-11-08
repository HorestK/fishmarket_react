import defaultImage from '../../assets/Image-not-found.png'
import {generatePath, Link} from "react-router-dom";
import {ROUTES} from "../../routes/routes.js";
import Button from "../ui/Button.jsx";
import Like from "../ui/Like.jsx";

export default function ProductItem({product}){
    return (
        <div className='h-[360px] w-[280px] border border-[#1B4332] rounded p-4 shrink-0'>
            <Link to={generatePath(ROUTES.PRODUCT_SHOW, {id: product?.id})}>
                <div className='hover:cursor-pointer'>
                    <img src={product.image || defaultImage}
                         alt='Item image'
                         className='w-full h-[180px]'
                    />
                    <span className='w-full inline-block text-xs'>{product?.name || ''}</span>
                    <span className='w-full inline-block text-xs'>{product?.category?.name || ''}</span>
                    <span className='w-full inline-block text-xs mb-3'>Tag</span>
                </div>
            </Link>
            <div className='border-t border-[#1B4332] pt-2 flex justify-between'>
                {product?.sale_price
                    ? <div className='flex gap-2'>
                        <span className='text-gray-500 line-through'>{product?.price || ''}</span>
                        <span className='text-[#1B4332]'>{product?.sale_price || ''}</span>
                    </div>
                    : <span className='text-[#1B4332]'>{product?.price || ''}</span>}
                <div className='flex flex-wrap gap-3'>
                    <Like className='w-[25px] h-[25px]' productId={product.id} isLiked={product.is_liked}/>
                    <Button className='py-1 px-3 text-xs'>В КОРЗИНУ</Button>
                </div>
            </div>
        </div>
    )
}