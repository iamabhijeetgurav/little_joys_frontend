import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addToCakes } from '../../Redux/Features/CakeCartSlice'
import './cakeSizePicker.css'

export const CAKE_WEIGHTS_KG = [0.5, 0.75, 1]

const CakeSizePicker = ({ cake }) => {
    const [weightKg, setWeightKg] = useState(CAKE_WEIGHTS_KG[0])
    const dispatch = useDispatch()
    const price = Math.round(Number(cake.price) * weightKg * 100) / 100

    return (
        <div className="cake-size-picker">
            <label>
                Cake weight
                <select value={weightKg} onChange={event => setWeightKg(Number(event.target.value))}>
                    {CAKE_WEIGHTS_KG.map(weight => <option key={weight} value={weight}>{weight} kg</option>)}
                </select>
            </label>
            <span>₹ {price.toFixed(2)}</span>
            <button type="button" className="add-cart btn" onClick={() => dispatch(addToCakes({ ...cake, weightKg }))}>
                Add
            </button>
        </div>
    )
}

export default CakeSizePicker
