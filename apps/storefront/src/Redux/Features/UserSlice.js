import { createSlice } from "@reduxjs/toolkit"
import UserService from "../../Service/UserService/UserService"

export const initialUserState = {
    user: null,
    loading: false,
    userToken: null,
    isAuthenticated: false,
    error: null,
}


const userSlice = createSlice({
    name: "user",
    initialState: initialUserState,
    reducers: {
        logoutUser: (state) => {
            state.user = null
            state.userToken = null
            state.isAuthenticated = false
            state.error = null
        },
        authenticationConfirmed: (state) => {
            state.isAuthenticated = Boolean(state.user && state.userToken)
        },
        loginSessionConfirmed: (state, action) => {
            state.user = action.payload.user
            state.userToken = action.payload.jwtToken
            state.isAuthenticated = Boolean(action.payload.user && action.payload.jwtToken)
        }
    },
    extraReducers: (builder) => {
        builder.addCase(UserService.userLogin.pending, state => {
            state.loading = true
            state.error = null
        })
        builder.addCase(UserService.userLogin.rejected, (state, action) => {
            state.error = action.payload
            state.loading = false
        })
        builder.addCase(UserService.userLogin.fulfilled, (state, action) => {
            state.loading = false
            if (!action.payload.otpRequired) {
                state.user = action.payload.user
                state.userToken = action.payload.jwtToken
                state.isAuthenticated = Boolean(action.payload.user && action.payload.jwtToken)
            }
        })

    }
})

export const userReducer = userSlice.reducer
export const{
    logoutUser,
    authenticationConfirmed,
    loginSessionConfirmed
}=userSlice.actions