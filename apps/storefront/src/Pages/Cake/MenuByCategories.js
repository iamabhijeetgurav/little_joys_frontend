import { useEffect, useState } from "react"
import { refineArray } from "../../Utils/RefineArray"
import { useDispatch } from "react-redux"
import { changeSelectedMenuValue, changeMenuView } from '../../Redux/Features/MenuFilterSlice'
import CakeService from '../../Service/CakeService/CakeService'
import MenuLoadError from '../Menu/MenuLoadError'
import './filterMenuList.css'

const FetchMenuByCategories = () => {

    const [menuByCategory, setMenuByCategory] = useState([])
    const [hasLoadError, setHasLoadError] = useState(false)
    const dispatch=useDispatch()
    const modifiedMenu = []

    useEffect(() => {
        let isCurrent = true

        CakeService.fetchAllCategories()
            .then(data => {
                if (!Array.isArray(data)) {
                    throw new Error('The category response was not a list.')
                }
                if (isCurrent) {
                    setMenuByCategory(data)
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

    refineArray(menuByCategory, modifiedMenu)

    return (
        <div className="menu-list">
            {hasLoadError
                ? <MenuLoadError message="Menu filters are temporarily unavailable." />
                : modifiedMenu.map((category) => {
                return (
                    <div className="menu-items" key={category} onClick={() => {
                        dispatch(changeSelectedMenuValue(category))
                        dispatch(changeMenuView("category"))
                    }}>
                        {category} <span>Cakes</span>
                    </div>
                )
            })}
        </div>
    )

}
export default FetchMenuByCategories
