import { useEffect, useState } from "react"
import { refineArray } from "../../Utils/RefineArray"
import CakeService from '../../Service/CakeService/CakeService'
import { useDispatch } from "react-redux"
import { changeSelectedMenuValue, changeMenuView } from '../../Redux/Features/MenuFilterSlice'
import MenuLoadError from '../Menu/MenuLoadError'
import './filterMenuList.css'

const FetchMenuByOccassions = () => {

    const [menuByOccassions, setMenuByOccassions] = useState([])
    const [hasLoadError, setHasLoadError] = useState(false)
    const dispatch = useDispatch()
    const modifiedMenu = []

    useEffect(() => {
        let isCurrent = true

        CakeService.fetchAllOccassions()
            .then(data => {
                if (!Array.isArray(data)) {
                    throw new Error('The occasion response was not a list.')
                }
                if (isCurrent) {
                    setMenuByOccassions(data)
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

    refineArray(menuByOccassions, modifiedMenu)

    return (
        <div className="menu-list">
            {hasLoadError
                ? <MenuLoadError message="Menu filters are temporarily unavailable." />
                : modifiedMenu.map((occasion) => {
                return (
                    <div className="menu-items" key={occasion} onClick={() => {
                        dispatch(changeSelectedMenuValue(occasion))
                        dispatch(changeMenuView("occassion"))
                    }}>
                        {occasion} <span>Cakes</span>
                    </div>
                )
            })}
        </div>
    )

}
export default FetchMenuByOccassions
