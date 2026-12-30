import {create} from 'zustand'
import {handleInput} from "../helpers/helpers.js";
import axios from "../api/axios.js";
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

        await axios.get('/sanctum/csrf-cookie')
        const res =
            await axios.post('/api' + ROUTES.USER_LOG, data)
        get().setUser(res.data.data)
    },

    userReg: async () => {
        const data = {
            name: get().user.name,
            email: get().user.email,
            password: get().user.password,
            password_confirmation: get().user.password_confirmation
        }

        await axios.get('/sanctum/csrf-cookie')
        const res = await axios.post('/api' + ROUTES.USER_REG, data)
        get().setUser(res.data.data)
    },

    userLogout: async () => {
        await axios.get('/sanctum/csrf-cookie')
        const res =
            await axios.post('/api' + ROUTES.USER_LOGOUT)

        get().setUser({})
    }
}) )