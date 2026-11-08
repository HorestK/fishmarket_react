import {create} from 'zustand'
import axios from "axios";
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
            const url = new URL(ROUTES.HOST_API + ROUTES.PRODUCT_INDEX)
            Object.entries(searchParams).forEach( (param) => {
                if(param[1] === undefined || param[1] === null) return

                url.searchParams.append(param[0], param[1])
            } )

            axios.defaults.withCredentials = true
            axios.defaults.withXSRFToken = true
            await axios.get(ROUTES.HOST + '/sanctum/csrf-cookie')
            const res = await axios.get(url)
            get().setProducts(res.data.data)
        }catch(e){
            console.error(e)
        }
    },

    getProduct: async (productId) => {
        try{
            const url = ROUTES.HOST_API + generatePath(ROUTES.PRODUCT_SHOW, {id: productId})

            const res = await axios.get(url)
            get().setProduct(res.data.data)
        }catch (e) {
            console.error(e)
        }
    },

    getUserWishlist: async (userId) => {
        try{
            const url = ROUTES.HOST_API + generatePath(ROUTES.USER_WISHLIST, {id: userId})
            axios.defaults.withCredentials = true
            axios.defaults.withXSRFToken = true
            await axios.get(ROUTES.HOST + '/sanctum/csrf-cookie')
            const res = await axios.get(url)
            get().setProducts(res.data.data)
        }catch(e){
            console.error(e)
        }
    }
}) )