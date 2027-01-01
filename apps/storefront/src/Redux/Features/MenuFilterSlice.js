import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedValue: '',
    viewToRender: 'allcakes'
}

const menuFilterSlice = createSlice({
    name: "menuFilter",
    initialState,
    reducers: {
        changeSelectedMenuValue: (state, action) => {
            state.selectedValue = action.payload
        },
        changeMenuView: (state, action) => {
            state.viewToRender = action.payload
        }
    }
})

export const menuFilterReducer = menuFilterSlice.reducer
export const {
    changeSelectedMenuValue,
    changeMenuView
} = menuFilterSlice.actions
