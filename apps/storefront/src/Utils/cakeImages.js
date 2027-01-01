import bananaWalnut from "../Assets/Images/Cakes/Banana-Walnut.png"
import blackForest from "../Assets/Images/Cakes/Black-Forest.png"
import blueberryCheesecake from "../Assets/Images/Cakes/Blueberry-Cheesecake.png"
import butterscotchCrunch from "../Assets/Images/Cakes/Butterscotch-Crunch.png"
import chocolateTruffle from "../Assets/Images/Cakes/Chocolate-Truffle.png"
import festiveFruitCake from "../Assets/Images/Cakes/Festive-Fruit-Cake.png"
import mangoDelight from "../Assets/Images/Cakes/Mango-delight.png"
import pineappleCream from "../Assets/Images/Cakes/Pineapple-Cream.png"
import rasmalaiCelebration from "../Assets/Images/Cakes/Rasmalai_Celebration.png"
import redVelvet from "../Assets/Images/Cakes/Red Velvet.png"
import strawberryShortcake from "../Assets/Images/Cakes/Strawberry-Shortcake.png"
import vanillaBerry from "../Assets/Images/Cakes/Vanilla-berry.png"
import fallbackCake from "../Assets/Images/Cakes/vanilla-eggless-cake.jpg"

const normalize = value => String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")

const cakeNameImages = [
    ["vanillaberry", vanillaBerry],
    ["mangodelight", mangoDelight],
    ["blackforest", blackForest],
    ["butterscotchcrunch", butterscotchCrunch],
    ["redvelvet", redVelvet],
    ["pineapplecream", pineappleCream],
    ["rasmalaicelebration", rasmalaiCelebration],
    ["blueberrycheesecake", blueberryCheesecake],
    ["bananawalnut", bananaWalnut],
    ["strawberryshortcake", strawberryShortcake],
    ["festivefruitcake", festiveFruitCake],
    ["chocolatetruffle", chocolateTruffle],
    ["chocotruffle", chocolateTruffle]
]

const flavourImages = {
    VANILLA: vanillaBerry,
    MANGO: mangoDelight,
    BLACK_FOREST: blackForest,
    BUTTERSCOTCH: butterscotchCrunch,
    RED_VELVET: redVelvet,
    PINEAPPLE: pineappleCream,
    RASMALAI: rasmalaiCelebration,
    CHEESECAKE: blueberryCheesecake,
    BANANA: bananaWalnut,
    STRAWBERRY: strawberryShortcake,
    FRUIT: festiveFruitCake,
    CHOCOLATE: chocolateTruffle
}

export const getCakeImage = cake => {
    const apiImage = cake.imageUrl || cake.imageURL || cake.photoUrl || cake.image
    if (apiImage) return apiImage

    const cakeName = normalize(cake.cakeName)
    const nameMatch = cakeNameImages.find(([key]) => cakeName.includes(key))
    if (nameMatch) return nameMatch[1]

    return flavourImages[String(cake.flavours || "").toUpperCase()] || fallbackCake
}
