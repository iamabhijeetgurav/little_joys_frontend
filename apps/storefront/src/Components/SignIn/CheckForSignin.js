import { useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"
import UserService from "../../Service/UserService/UserService"
import CheckOTP from "../OtpModal/CheckOTP"
import { useDispatch } from "react-redux"

const CheckForSignin = () => {
    const [emailOrMobile, setEmailOrMobile] = useState('')
    const [userToCheck, setUserToCheck] = useState(null)
    const [password, setPassword] = useState('')
    const [challengeToken, setChallengeToken] = useState('')
    const [maskedEmail, setMaskedEmail] = useState('')
    const [isOtpOpen, setIsOtpOpen] = useState(false)
    const [isAuthenticating, setIsAuthenticating] = useState(false)
    const dispatch = useDispatch()

    const handleLogin = async () => {
        if (!emailOrMobile.trim()) {
            toast.warning("Please enter your mobile or email")
            return
        }
        try {
            setUserToCheck(null)
            const response = await UserService.findUserByEmailOrMobile(emailOrMobile)
            setUserToCheck(response)
        } catch (error) {
            toast.warning(error.response?.data || "User not found")
        }
    }

    const handleOpenModal = (challenge, email) => {
        setChallengeToken(challenge)
        setMaskedEmail(email || '')
        setIsOtpOpen(true)
    }

    const authenticateLogin = async () => {
        if (isAuthenticating) return;
        setIsAuthenticating(true);
        try {
            const payload = { username: userToCheck.name, password }
            const data = await dispatch(UserService.userLogin(payload)).unwrap()
            if (data) {
                if (data.otpRequired) {
                    handleOpenModal(data.challengeToken, data.maskedEmail)
                }
            }
        } catch (error) {
            const status = error?.response?.status ?? error?.status;
            if (status === 401) {
                toast.error("Invalid username or password");
            } else if (status == 429) {
                toast.error(error?.message || "Too many requests. Please try again later.");
            } else {
                toast.error("Something went wrong. Please try again.");
            }
        } finally {
            setIsAuthenticating(false);
        }
    }

    return (
        <div className="check-email-mobile">
            <div className="signin-card-heading">
                <span>LittleJoys account</span>
                <h1>{!userToCheck ? 'Welcome back' : 'One more step'}</h1>
                <p>Sign in to make your celebrations a little sweeter.</p>
            </div>
            {!userToCheck ? (
                <>
                    <div className="input-email-mobile">
                        <div className="mb-2">
                            <label className="form-label">Mobile or email</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your mobile or email"
                                value={emailOrMobile}
                                onChange={(e) => setEmailOrMobile(e.target.value)}
                            />
                        </div>
                        <div className="check-button" style={{ textAlign: "center" }}>
                            <button
                                className="btn signin-action"
                                onClick={handleLogin}
                            >
                                Continue
                            </button>
                        </div>
                        <div className="registerUser">
                            <p>
                                Don't have an account yet? <Link to='/signup'>Signup here</Link>
                            </p>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className="check-email-password">
                        <div className="mb-3">
                            <label className="form-label">Username</label>
                            <input
                                type="text"
                                className="form-control"
                                value={userToCheck.name ?? ''}
                                readOnly
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Enter Password</label>
                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div className="login-button">
                            <button
                                className="btn signin-action"
                                disabled={isAuthenticating}
                                onClick={() => {
                                    if (password.length === 0) {
                                        toast.warning("Password cannot be blank")
                                    } else {
                                        authenticateLogin()
                                    }
                                }}
                            >
                                {isAuthenticating ? 'Logging in…' : 'Login'}
                            </button>
                        </div>
                    </div>
                </>
            )}

            <CheckOTP
                challengeToken={challengeToken}
                maskedEmail={maskedEmail}
                isOpen={isOtpOpen}
                onClose={() => setIsOtpOpen(false)}
            />
        </div>
    )
}

export default CheckForSignin