import {create} from 'zustand'
import axios from "../api/axios.js";
import {ROUTES} from "../routes/routes.js";
import {generatePath} from "react-router-dom";

export const useProductStore
    = create( (set, get) => ({
    product: {},
    products: [],

    setProduct: newProduct => set( () => ({product: newProduct}) ),
    setProducts: newProducts => set( () => ({products: newProducts}) ),

    getProducts: async (searchParams = {}) => {
        try{
            let url = '/api' + ROUTES.PRODUCT_INDEX + '?'
            Object.entries(searchParams).forEach( (param) => {
                if(param[1] === undefined || param[1] === null) return

                url += (param[0] + '=' + param[1] + '&')
            } )

            await axios.get('/sanctum/csrf-cookie')
            const res = await axios.get(url)
            get().setProducts(res.data.data)
        }catch(e){
            console.error(e)
        }
    },

    getProduct: async (productId) => {
        try{
            const res =
                await axios.get('/api' + generatePath(ROUTES.PRODUCT_SHOW, {id: productId}))
            get().setProduct(res.data.data)
        }catch (e) {
            console.error(e)
        }
    },

    getUserWishlist: async (userId) => {
        try{
            await axios.get('/sanctum/csrf-cookie')
            const res =
                await axios.get('/api' + generatePath(ROUTES.USER_WISHLIST, {id: userId}))
            get().setProducts(res.data.data)
        }catch(e){
            console.error(e)
        }
    }
}) )