import { authenticationConfirmed, logoutUser, userReducer } from "./UserSlice"
import UserService from "../../Service/UserService/UserService"

describe("user slice", () => {
    test("does not authenticate when password login has not been OTP-confirmed", () => {
        const state = userReducer(undefined, UserService.userLogin.fulfilled({
            jwtToken: "test-token",
            user: { id: 1, name: "Test User" }
        }, "request-id", { username: "test", password: "password" }))

        expect(state.user).toEqual({ id: 1, name: "Test User" })
        expect(state.userToken).toBe("test-token")
        expect(state.isAuthenticated).toBe(false)
    })

    test("confirms authentication only when user and token are present", () => {
        const loggedInState = userReducer(undefined, UserService.userLogin.fulfilled({
            jwtToken: "test-token",
            user: { id: 1, name: "Test User" }
        }, "request-id", { username: "test", password: "password" }))

        const confirmedState = userReducer(loggedInState, authenticationConfirmed())

        expect(confirmedState.isAuthenticated).toBe(true)
    })

    test("logout clears authentication state", () => {
        const loggedInState = {
            user: { id: 1, name: "Test User" },
            loading: false,
            userToken: "test-token",
            isAuthenticated: true,
            error: null
        }

        expect(userReducer(loggedInState, logoutUser())).toMatchObject({
            user: null,
            userToken: null,
            isAuthenticated: false,
            error: null
        })
    })
})
