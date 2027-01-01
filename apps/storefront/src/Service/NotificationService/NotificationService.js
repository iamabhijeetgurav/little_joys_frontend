import apiClient from "../apiClient"

class NotificationService {

    sendOtp = (key, email) => {
        const sendOtpURL = process.env.REACT_APP_USER_OTP_SEND_URL ||
            process.env.REACT_APP_BASE_API_URL_USER + '/otp/send'
        return apiClient.post(sendOtpURL, { key, email }).then(response => response.data)
    }

    verifyOtp = (key, otp) => {
        const verifyOtpURL = process.env.REACT_APP_USER_OTP_VERIFY_URL ||
            process.env.REACT_APP_BASE_API_URL_USER + '/otp/verify'
        return apiClient.post(verifyOtpURL, { key, otp }).then(response => response.data)
    }

}

export default new NotificationService