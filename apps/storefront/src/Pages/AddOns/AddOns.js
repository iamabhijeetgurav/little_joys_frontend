import { useEffect, useState } from "react"
import AddOnService from "../../Service/AddOnService/AddOnService"
import { addToAddons } from '../../Redux/Features/AddonCartSlice'
import { useDispatch } from "react-redux";
import MenuLoadError from '../Menu/MenuLoadError'
import { getAddOnImage } from '../../Utils/addonImages'
import './addon.css'


const AddOns = () => {

    const [addOns, setAddOns] = useState([])
    const [hasLoadError, setHasLoadError] = useState(false)
    const dispatch = useDispatch()

    useEffect(() => {
        let isCurrent = true

        AddOnService.fetchAllAddons()
            .then(data => {
                if (!Array.isArray(data)) {
                    throw new Error('The add-ons response was not a list.')
                }
                if (isCurrent) {
                    setAddOns(data)
                }
            })
            .catch(() => {
                if (isCurrent) {
                    setHasLoadError(true)
                }
            })

        return () => {
            isCurrent = false
        }
    }, [])

    return (
        <div className="addons">
            <div className="addon-title">
                <p>Make it more special...</p>
            </div>
            <div className="addon-list" >
                {hasLoadError
                    ? <MenuLoadError message="Add-ons are temporarily unavailable. Please try again." />
                    : addOns.map((addon) => {
                        return (
                            <div className="card-addon" key={addon.id} onClick={() => {
                                dispatch(addToAddons(addon))
                            }}>
                                <img className="addon-card-image" src={getAddOnImage(addon)} alt={addon.name} />
                                <div className="row" >
                                    <div className="addon-name">
                                        {addon.name}
                                    </div>
                                    <div className="addon-price">
                                        <p>₹ {addon.price}</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
            </div>
        </div>
    )
}

export default AddOns
