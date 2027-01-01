import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Footer from '../../Components/Footer/Footer'
import Header from '../../Components/Header/Header'
import './profile.css'

const Profile = () => {
    const user = useSelector(state => state.user.user)
    return (
    <div className="main-profile">
        <Header />
        <main className="profile-page">
            <div className="profile-heading">
                <span>Little Joys account</span>
                <h1>My Profile</h1>
                <p>Your account and cake orders in one place.</p>
            </div>
            <div className="profile-layout">
                <nav className="profile-nav" aria-label="Account navigation">
                    <Link to="/profile" aria-current="page">My Profile</Link>
                    <Link to="/my-orders">My Orders</Link>
                </nav>
                <section className="profile-panel" aria-labelledby="profile-details-title">
                    <h2 id="profile-details-title">Personal details</h2>
                    <p className="profile-description">Your contact information for Little Joys.</p>
                    <dl className="profile-details">
                        <div><dt>Name</dt><dd>{user?.name || 'Not available'}</dd></div>
                        <div><dt>Email</dt><dd>{user?.email || 'Not available'}</dd></div>
                        <div><dt>Mobile</dt><dd>{user?.mobile || 'Not available'}</dd></div>
                    </dl>
                    <Link className="profile-orders-link" to="/my-orders">View my orders →</Link>
                </section>
            </div>
        </main>
        <Footer />
    </div>
    )
}

export default Profile
