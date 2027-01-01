import { useEffect, useState } from "react"
import { refineArray } from "../../Utils/RefineArray"
import { useDispatch } from "react-redux"
import { changeSelectedMenuValue, changeMenuView } from '../../Redux/Features/MenuFilterSlice'
import CakeService from '../../Service/CakeService/CakeService'
import MenuLoadError from '../Menu/MenuLoadError'
import './filterMenuList.css'

const FetchMenuByFlavours = () => {

    const [menuByFlavours, setMenuByFlavours] = useState([])
    const [hasLoadError, setHasLoadError] = useState(false)

    const dispatch = useDispatch()

    const modifiedMenu = []

    useEffect(() => {
        let isCurrent = true

        CakeService.fetchAllFlavours()
            .then(data => {
                if (!Array.isArray(data)) {
                    throw new Error('The flavour response was not a list.')
                }
                if (isCurrent) {
                    setMenuByFlavours(data)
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

    refineArray(menuByFlavours, modifiedMenu)

    return (
        <div className="menu-list">
            {hasLoadError
                ? <MenuLoadError message="Menu filters are temporarily unavailable." />
                : modifiedMenu.map((flavour) => {
                return (
                    <div className="menu-items" key={flavour}
                        onClick={() => {
                            dispatch(changeSelectedMenuValue(flavour))
                            dispatch(changeMenuView("flavour"))
                        }}>
                        {flavour}
                    </div>
                )
            })}
        </div>
    )

}
export default FetchMenuByFlavours
