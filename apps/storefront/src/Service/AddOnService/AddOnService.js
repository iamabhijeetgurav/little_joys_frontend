import apiClient from "../apiClient"

class AddOnService {
    fetchAllAddons() {
        const fetchAllAddons = process.env.REACT_APP_BASE_API_URL_ADDON + "/getAllAddons"
        return apiClient.get(fetchAllAddons).then(response => response.data)
    }
}

export default new AddOnService()