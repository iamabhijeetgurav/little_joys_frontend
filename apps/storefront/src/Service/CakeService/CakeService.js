import apiClient from "../apiClient"
import { convertStringToEnum, capitalizeString } from "../../Utils/RefineArray"

class CakeService {
    fetchAllCakes() {
        const fetchDataURL = process.env.REACT_APP_BASE_API_URL_CAKE + "/allcakes"
        return apiClient.get(fetchDataURL).then(response => response.data)
    }

    fetchAllCategories() {
        const fetchDataURL = process.env.REACT_APP_BASE_API_URL_CAKE + "/cake-categories"
        return apiClient.get(fetchDataURL).then(response => response.data)
    }

    fetchAllFlavours() {
        const fetchDataURL = process.env.REACT_APP_BASE_API_URL_CAKE + "/cake-flavours"
        return apiClient.get(fetchDataURL).then(response => response.data)
    }

    fetchAllOccassions() {
        const fetchDataURL = process.env.REACT_APP_BASE_API_URL_CAKE + "/menu-cakes"
        return apiClient.get(fetchDataURL).then(response => response.data)
    }

    fetchCakeByCategory = (category) => {
        let categoryToFind = capitalizeString(category)
        const fetchDataURL = process.env.REACT_APP_BASE_API_URL_CAKE + "/byCategory/" + categoryToFind

        return apiClient.get(fetchDataURL).then(response => response.data)

    }

    fetchCakeByFlavours = (flavour) => {
        let flavourToFind = capitalizeString(flavour)
        const fetchDataURL = process.env.REACT_APP_BASE_API_URL_CAKE + "/byFlavours/" + flavourToFind

        return apiClient.get(fetchDataURL).then(response => response.data)

    }

    fetchCakeByOccassions = (occasions) => {
        let occasion = convertStringToEnum(occasions)
        const fetchDataURL = process.env.REACT_APP_BASE_API_URL_CAKE + "/byOccasions/" + occasion

        return apiClient.get(fetchDataURL).then(response => response.data)

    }
}

export default new CakeService()