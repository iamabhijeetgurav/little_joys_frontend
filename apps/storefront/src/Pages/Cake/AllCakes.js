import CakeSizePicker from '../../Components/CakeSizePicker/CakeSizePicker'
import { useEffect, useState } from "react"
import CakeService from '../../Service/CakeService/CakeService'
import MenuLoadError from '../Menu/MenuLoadError'
import { getCakeImage } from '../../Utils/cakeImages'
import nonVegIcon from '../../Assets/Icons/non-veg.png'
import vegIcon from '../../Assets/Icons/veg.png'
import './displayCakesList.css'

const AllCakes = () => {

    const [allCakes, setAllCakes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [hasLoadError, setHasLoadError] = useState(false)

    useEffect(() => {
        let isCurrent = true

        CakeService.fetchAllCakes()
            .then(data => {
                if (!Array.isArray(data)) {
                    throw new Error('The menu response was not a list.')
                }
                if (isCurrent) {
                    setAllCakes(data)
                }
            })
            .catch(() => {
                if (isCurrent) {
                    setHasLoadError(true)
                }
            })
            .finally(() => {
                if (isCurrent) {
                    setIsLoading(false)
                }
            })

        return () => {
            isCurrent = false
        }
    }, [])

    if (isLoading) {
        return <div className="all-cakes" role="status">Loading menu...</div>
    }

    if (hasLoadError) {
        return (
            <div className="all-cakes">
                <MenuLoadError />
            </div>
        )
    }

    return (
        <div className="all-cakes">
            < div className="row row-cols-1 row-cols-md-2 g-4" >
                {allCakes.map((cake) => {
                    return (
                        <div className="allcakes-list" key={cake.id} >
                            <div className="row">
                                <div className="col">
                                    {/* Image */}
                                    <div className="cakecard-img" >
                                        <img src={getCakeImage(cake)} alt={cake.cakeName} />
                                    </div>
                                </div>
                                <div className="col">
                                    {/* INFO TAG */}
                                    <div className="row">
                                        {/* Cake name */}
                                        <div className="cakecard-name">
                                            <span>{cake.cakeName}</span>
                                        </div>
                                    </div>
                                    <div className="row">
                                        {/* Cake Info*/}
                                        <div className="cakecard-description" >
                                            <span>{cake.description}</span>
                                        </div>
                                    </div>

                                    <div className="row" >
                                        <div className="col">
                                            <div className="cake-weight-tag-price" style={{ display: "flex", justifyContent: "space-between" }}>
                                                <div className="cake-weight-cat" >
                                                    <div className="cakecard-category">
                                                        {cake.category === "EGG" ? <img src={nonVegIcon} alt="Non-vegetarian" style={{ height: "25px", width: "25px" }} /> : <img src={vegIcon} alt="Vegetarian" style={{ height: "25px", width: "25px" }} />}
                                                    </div>
                                                </div>
                                                <div className="cakecard-price" >
                                                    <span>₹ {cake.price} / kg</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col">
                                            <CakeSizePicker cake={cake} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div >
                    )
                })}
            </div>
        </div>
    )
}

export default AllCakes
