import {create} from 'zustand'
import {handleInput} from "../helpers/helpers.js";
import axios from "axios";
import {ROUTES} from "../routes/routes.js";

export const useUserStore
    = create( (set, get) => ({
    user: {},

    setUser: newUser => set( () => ({user: newUser}) ),

    handleUser: (e) => {
        const data = handleInput(e)
        get().setUser({...get().user, ...data})
    },

    userLog: async () => {
        const data = {
            name: get().user.name,
            email: get().user.email,
            password: get().user.password,
        }

        axios.defaults.withCredentials = true
        axios.defaults.withXSRFToken = true
        await axios.get(ROUTES.HOST + '/sanctum/csrf-cookie')
        const res = await axios.post(ROUTES.HOST_API + ROUTES.USER_LOG, data)
        get().setUser(res.data.data)
    },

    userReg: async () => {
        const data = {
            name: get().user.name,
            email: get().user.email,
            password: get().user.password,
            password_confirmation: get().user.password_confirmation
        }

        axios.defaults.withCredentials = true
        axios.defaults.withXSRFToken = true
        await axios.get(ROUTES.HOST + '/sanctum/csrf-cookie')
        const res = await axios.post(ROUTES.HOST_API + ROUTES.USER_REG, data)
        get().setUser(res.data.data)
    },

    userLogout: async () => {
        axios.defaults.withCredentials = true
        axios.defaults.withXSRFToken = true
        await axios.get(ROUTES.HOST + '/sanctum/csrf-cookie')
        const res = await axios.post(ROUTES.HOST_API + ROUTES.USER_LOGOUT)

        get().setUser({})
    }
}) )