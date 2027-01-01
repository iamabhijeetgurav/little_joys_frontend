import {
    changeMenuView,
    changeSelectedMenuValue,
    menuFilterReducer
} from "./MenuFilterSlice"

describe("menu filter slice", () => {
    test("stores the selected category and view", () => {
        let state = menuFilterReducer(undefined, changeSelectedMenuValue("Birthday"))
        state = menuFilterReducer(state, changeMenuView("category"))

        expect(state).toEqual({
            selectedValue: "Birthday",
            viewToRender: "category"
        })
    })
})
