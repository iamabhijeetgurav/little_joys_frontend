import { createAsyncThunk } from "@reduxjs/toolkit"
import apiClient, { getApiErrorMessage } from "../apiClient"

class UserService {

    findUserByEmailOrMobile = (emailOrMobile) => {
        const checkUserByEmailOrMobileURL = process.env.REACT_APP_BASE_API_URL_USER + '/findByEmailOrMobile'
        return apiClient.get(checkUserByEmailOrMobileURL,
            {
                params: { mobile: emailOrMobile, email: emailOrMobile }
            }).then(response => response.data)
    }

    userLogin = createAsyncThunk(
        'user/login',
        async (JWTRequest, { rejectWithValue }) => {
            const createJWTTokenURL = process.env.REACT_APP_BASE_API_URL_USER + '/authenticate'
            try {
                const data = await apiClient.post(createJWTTokenURL, JWTRequest).then(response => response.data)
                return data
            } catch (error) {
                return rejectWithValue({
                    status: error?.response?.status,
                    data: error?.response?.data,
                    message: getApiErrorMessage(error, "Unable to sign in. Please try again."),
                })
            }
        }
    )

    verifyLoginOtp = (challengeToken, otp) => {
        const verifyOtpURL = process.env.REACT_APP_BASE_API_URL_USER + '/authenticate/verify-otp'
        return apiClient.post(verifyOtpURL, { challengeToken, otp }).then(response => response.data)
    }

    resendLoginOtp = (challengeToken) => {
        const resendOtpURL = process.env.REACT_APP_BASE_API_URL_USER + '/authenticate/resend-otp'
        return apiClient.post(resendOtpURL, { challengeToken }).then(response => response.data)
    }

    createUser = (user) => {
        const createUserURL = process.env.REACT_APP_BASE_API_URL_USER + '/adduser'
        return apiClient.post(createUserURL, user).then(response => response.data)
    }
}

export default new UserService()