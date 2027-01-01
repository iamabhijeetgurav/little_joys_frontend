import CakeSizePicker from '../../Components/CakeSizePicker/CakeSizePicker'
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import CakeService from '../../Service/CakeService/CakeService'
import outOfStockImage from '../../Assets/Images/others/outOfStock.jpg'
import MenuLoadError from '../Menu/MenuLoadError'
import { getCakeImage } from '../../Utils/cakeImages'
import nonVegIcon from '../../Assets/Icons/non-veg.png'
import vegIcon from '../../Assets/Icons/veg.png'
import './displayCakesList.css'


const CakesByFlavours = () => {

    const [cakesByFlavours, setCakesByFlavours] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [hasLoadError, setHasLoadError] = useState(false)
    const valueToFind = useSelector((state) => state.menuFilter.selectedValue)


    useEffect(() => {
        let isCurrent = true
        setIsLoading(true)
        setHasLoadError(false)

        CakeService.fetchCakeByFlavours(valueToFind)
            .then(data => {
                if (!Array.isArray(data)) {
                    throw new Error('The flavour cakes response was not a list.')
                }
                if (isCurrent) {
                    setCakesByFlavours(data)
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
    }, [valueToFind])

    if (isLoading) {
        return <div className="cakes-by-flavours" role="status">Loading menu...</div>
    }

    if (hasLoadError) {
        return <MenuLoadError />
    }

    return (
        <div className="cakes-by-flavours">
            {cakesByFlavours.length !== 0
                ?
                <div className="flavourwise-list">
                    < div className="row row-cols-1 row-cols-md-2 g-4" >
                        {cakesByFlavours && cakesByFlavours.map((cake) => {
                            return (
                                <div className="flavourwise-cake" key={cake.id} >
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
                :
                <div className='outOfStock'>
                    <img src={outOfStockImage} width={400} height={400} alt='outofstock-image' />
                    <div className="out-of-stock-text" style={{ textAlign: "center", marginTop: "1rem", fontWeight: "bolder" }}>
                        Sorry the cakes you're looking for are currently unavailable...&#128542;
                    </div>
                </div>
            }
        </div>
    )
}

export default CakesByFlavours
