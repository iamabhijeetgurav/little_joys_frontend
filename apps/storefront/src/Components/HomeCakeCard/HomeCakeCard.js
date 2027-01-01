import { getCakeImage } from "../../Utils/cakeImages"

const HomeCakeCard = ({ cake, onView, index }) => (
    <article className="home-cake-card" key={`${cake.id}-${index}`}>
        <button type="button" onClick={onView} aria-label={`View ${cake.cakeName}`}>
            <div className="home-cake-image">
                <img src={getCakeImage(cake)} alt={cake.cakeName} />
                {cake.price && <span>From ₹ {cake.price}</span>}
            </div>
            <div className="home-cake-meta">
                <h3>{cake.cakeName}</h3>
                <span>View cake <b aria-hidden="true">→</b></span>
            </div>
        </button>
    </article>
)

export default HomeCakeCard
