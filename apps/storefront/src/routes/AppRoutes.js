import { Navigate, Route, Routes } from "react-router-dom"
import { lazy, Suspense } from "react"
import PageLoader from '../Components/PageLoader/PageLoader'
import Home from "../Pages/Home/Home"
import AboutUs from "../Pages/AboutUs/AboutUs"
import PrivacyPolicy from "../Pages/PrivacyPolicy/PrivacyPolicy"
import RefundPolicy from "../Pages/RefundPolicy/RefundPolicy"
import TermsOfUse from "../Pages/TermsOfUse/TermsOfUse"
import ProtectedRoute from "./ProtectedRoute"

const Menu = lazy(() => import("../Pages/Menu/Menu"))
const FinalCart = lazy(() => import("../Pages/Cart/FinalCart"))
const SignIn = lazy(() => import("../Components/SignIn/SignIn"))
const Signup = lazy(() => import("../Components/Signup/Signup"))
const AddOns = lazy(() => import("../Pages/AddOns/AddOns"))
const Profile = lazy(() => import("../Pages/Profile/Profile"))
const MyOrders = lazy(() => import("../Pages/MyOrders/MyOrders"))

const AppRoutes = () => (
    <Suspense fallback={<PageLoader />}>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<FinalCart />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/addons" element={<AddOns />} />

        <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/my-orders" element={<MyOrders />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
)

export default AppRoutes
