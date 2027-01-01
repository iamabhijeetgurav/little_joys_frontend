import Footer from "../Footer/Footer"
import Header from "../Header/Header"
import CheckForSignin from "./CheckForSignin"
import "./signin.css"

const SignIn = () => {
    return (
        <>
            <div className="header">
                <Header />
            </div>

            <div className="signin" >
                <CheckForSignin />
            </div>

            <div className="footer signin-footer">
                <Footer />
            </div>
        </>
    )
}

export default SignIn