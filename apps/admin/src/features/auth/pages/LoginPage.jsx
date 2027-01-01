import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { userServiceUrl } from "../../../config/environment";
import { postJson } from "../../../api/userApi";
import { getAdminSession, hasAdminRole, saveAdminSession } from "../adminSession";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [challengeToken, setChallengeToken] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isConfigured = Boolean(userServiceUrl);

  useEffect(() => {
    if (getAdminSession()) {
      navigate(location.state?.from || "/", { replace: true });
    }
  }, [location.state, navigate]);

  const acceptLoginResponse = data => {
    if (data.otpRequired) {
      setChallengeToken(data.challengeToken || "");
      setMaskedEmail(data.maskedEmail || "");
      setStatus("Enter the verification code sent to your email.");
      return;
    }

    if (!data.jwtToken || !data.user) {
      throw new Error("The login response did not include a session.");
    }
    if (!hasAdminRole(data.user)) {
      throw new Error("This account does not have admin access.");
    }

    saveAdminSession({ token: data.jwtToken, user: data.user });
    navigate(location.state?.from || "/", { replace: true });
  };

  const handlePasswordLogin = async event => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setStatus("");

    try {
      acceptLoginResponse(await postJson("/authenticate", { username, password }));
    } catch (requestError) {
      setError(requestError.message || "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOtpVerify = async event => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      acceptLoginResponse(await postJson("/authenticate/verify-otp", { challengeToken, otp }));
    } catch (requestError) {
      setError(requestError.message || "Unable to verify the code.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setSubmitting(true);
    setError("");

    try {
      await postJson("/authenticate/resend-otp", { challengeToken });
      setStatus("A new verification code was sent.");
    } catch (requestError) {
      setError(requestError.message || "Unable to resend the code.");
    } finally {
      setSubmitting(false);
    }
  };

  if (getAdminSession()) {
    return <Navigate to={location.state?.from || "/"} replace />;
  }

  return (
    <main className="admin-login-shell">
      <section className="admin-login-panel">
        <div className="admin-login-brand">
          <p>Little Joys</p>
          <h1>Admin</h1>
          <span>Sign in to manage orders and celebrations.</span>
        </div>

        {!challengeToken ? (
          <form className="admin-login-form" onSubmit={handlePasswordLogin}>
            <label htmlFor="username">Username</label>
            <input id="username" value={username} onChange={event => setUsername(event.target.value)} autoComplete="username" required />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" required />
            {error && <div className="admin-form-message error" role="alert">{error}</div>}
            {status && <div className="admin-form-message" role="status">{status}</div>}
            <button type="submit" disabled={submitting || !isConfigured}>{submitting ? "Signing in..." : "Sign in"}</button>
            {!isConfigured && <div className="admin-form-message error">Admin API configuration is missing.</div>}
          </form>
        ) : (
          <form className="admin-login-form" onSubmit={handleOtpVerify}>
            <div className="admin-otp-heading">
              <h2>Verification required</h2>
              <p>{maskedEmail ? `Enter the code sent to ${maskedEmail}.` : "Enter the verification code."}</p>
            </div>
            <label htmlFor="otp">6-digit code</label>
            <input id="otp" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={otp} onChange={event => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} autoComplete="one-time-code" required />
            {error && <div className="admin-form-message error" role="alert">{error}</div>}
            {status && <div className="admin-form-message" role="status">{status}</div>}
            <button type="submit" disabled={submitting || !isConfigured || otp.length !== 6}>{submitting ? "Verifying..." : "Verify & continue"}</button>
            <button type="button" className="admin-text-button" onClick={handleResendOtp} disabled={submitting}>Resend code</button>
            <button type="button" className="admin-text-button" onClick={() => { setChallengeToken(""); setOtp(""); setError(""); setStatus(""); }}>Back to sign in</button>
          </form>
        )}
      </section>
    </main>
  );
};

export default LoginPage;
