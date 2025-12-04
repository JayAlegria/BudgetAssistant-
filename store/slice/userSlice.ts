import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
    id: string;
    name: string;
    email: string;
    image: string
    provider: string
    income: number
    expenses: number
    createdAt: string
    updatedAt: string
}

interface AuthState {
    info: UserState | null,
    isAuthenticated: boolean
}

const initialState:AuthState = {
    info: {
        id: "",
        name: "",
        email: "",
        image: "",
        provider: "",
        income: 0,
        expenses: 0,
        createdAt: "",
        updatedAt: ""
    },
    isAuthenticated: false
}

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action:PayloadAction<UserState>) => {
            state.info = action.payload
            state.isAuthenticated = true
        }, 
        clearUser: (state) => {
            state.info = null
            state.isAuthenticated = false
        }
    }
})

export const {setUser, clearUser} = userSlice.actions
export default userSlice.reducer