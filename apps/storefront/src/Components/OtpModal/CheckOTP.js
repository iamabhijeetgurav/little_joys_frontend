import { useRef, useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginSessionConfirmed } from "../../Redux/Features/UserSlice";
import UserService from "../../Service/UserService/UserService";
import './otp-modal.css';

const CheckOTP = ({ challengeToken, maskedEmail, isOpen, onClose }) => {
    const inputRefs = useRef([]);
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const [otp, setOtp] = useState(Array(6).fill(''));
    const [retryAttempts, setRetryAttempts] = useState(0);
    const [isVerifying, setIsVerifying] = useState(false);

    const cart = useSelector((state) => state.cakeCart.items)

    // Extract status from either a rejectWithValue object or a raw Axios error
    const getErrorStatus = (error) => error?.status ?? error?.response?.status;

    // Extract a human-readable message from either error shape
    const getErrorMessage = (error, fallback) => {
        if (error?.message) return error.message;
        const data = error?.response?.data;
        if (typeof data === 'string') return data;
        if (data?.message) return data.message;
        return fallback;
    };

    const validateOTP = async () => {
        if (isVerifying) return;           // guard against double-submit
        setIsVerifying(true);
        try {
            const joinedOtp = otp.join('');
            const session = await UserService.verifyLoginOtp(challengeToken, joinedOtp);
            dispatch(loginSessionConfirmed(session))
            toast.success("OTP Verified!");
            setRetryAttempts(0);
            onClose()
            const requestedPath = location.state?.from?.pathname
            if (requestedPath) {
                navigate(requestedPath)
            } else if (cart.length === 0) {
                navigate('/menu')
            } else {
                navigate('/cart')
            }
        } catch (error) {
            const status = getErrorStatus(error);
            if (status === 400 || status === 401) {
                // Compute next value outside the state setter (StrictMode calls updaters twice)
                const attempts = retryAttempts + 1;
                setRetryAttempts(attempts);

                const attemptsLeft = 3 - attempts;
                if (attempts >= 3) {
                    toast.error("Too many failed attempts. Please try again in a few minutes.");
                    setOtp(Array(6).fill(''));
                    inputRefs.current[0]?.focus();
                } else {
                    toast.warning(`Invalid OTP! You have ${attemptsLeft} attempt${attemptsLeft > 1 ? 's' : ''} left.`);
                }
            } else {
                toast.warning(getErrorMessage(error, "Failed to verify OTP"));
            }
        } finally {
            setIsVerifying(false);
        }
    };

    const handleChange = (index, value) => {
        if (!/^\d?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        const pastedOtp = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (!pastedOtp) return;

        e.preventDefault();
        const nextOtp = Array(6).fill('');
        pastedOtp.split('').forEach((digit, index) => {
            nextOtp[index] = digit;
        });
        setOtp(nextOtp);

        // Focus the next empty box, or the last box if fully pasted
        const nextEmpty = pastedOtp.length < 6 ? pastedOtp.length : 5;
        inputRefs.current[nextEmpty]?.focus();
    };

    const isOtpComplete = otp.every(val => val !== '');

    useEffect(() => {
        if (!isOpen) {
            setOtp(Array(6).fill(''));
            setRetryAttempts(0);
            setIsVerifying(false);
            return;
        }

        inputRefs.current[0]?.focus();
    }, [isOpen, challengeToken]);

    // Lock body scroll while modal is open
    useEffect(() => {
        if (!isOpen) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = original; };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async () => {
        await validateOTP()
    }

    const handleResend = async () => {
        try {
            await UserService.resendLoginOtp(challengeToken)
            toast.success("A new verification code was sent.")
        } catch (error) {
            toast.warning(getErrorMessage(error, "Unable to resend OTP"))
        }
    }

    const modalContent = (
        <div className="otp-overlay" id="OTPModal">
            <div className="otp-backdrop" onClick={onClose} aria-hidden="true" />
            <div className="otp-card" role="dialog" aria-modal="true" aria-labelledby="OTPModalLabel" aria-describedby="OTPModalDescription" tabIndex="-1">
                    <button type="button" className="otp-close" onClick={onClose} aria-label="Close">×</button>
                    <div className="otp-heading">
                        <div className="otp-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="5" width="18" height="14" rx="3" />
                                <path d="m4 7 8 6 8-6" />
                            </svg>
                        </div>
                        <span className="otp-eyebrow">Little Joys</span>
                        <h2 id="OTPModalLabel">Check your inbox</h2>
                        <p id="OTPModalDescription">Enter the 6-digit code{maskedEmail ? <> sent to <strong>{maskedEmail}</strong></> : ' sent to your email'}.</p>
                    </div>
                    <div className="otp-digits" role="group" aria-label="Verification code">
                            {otp.map((digit, i) => (
                                <input
                                    key={i}
                                    type="text"
                                    maxLength="1"
                                    className="otp-digit"
                                    value={digit}
                                    onChange={(e) => handleChange(i, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(i, e)}
                                    onPaste={handlePaste}
                                    inputMode="numeric"
                                    autoComplete={i === 0 ? "one-time-code" : "off"}
                                    aria-label={`Digit ${i + 1}`}
                                    ref={(el) => inputRefs.current[i] = el}
                                />
                            ))}
                    </div>
                    <div className="otp-actions">
                        <button
                            type="button"
                            className="otp-submit"
                            disabled={!isOtpComplete || isVerifying}
                            onClick={handleSubmit}
                        >
                            {isVerifying ? 'Verifying…' : 'Verify code'}
                        </button>
                        <p>Didn’t get the code? <button type="button" className="otp-resend" onClick={handleResend}>Resend code</button></p>
                    </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default CheckOTP;