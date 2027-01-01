import birthdayCandles from "../Assets/Images/Add-ons/Birthday-Candles.png"
import celebrationCard from "../Assets/Images/Add-ons/Celebration-Card.png"
import chocolatePack from "../Assets/Images/Add-ons/Chocolate-Pack.png"
import goldCakeTopper from "../Assets/Images/Add-ons/Gold-Cake-Topper.png"
import numberCandle from "../Assets/Images/Add-ons/Number-Candle.png"
import ribbonGiftWrap from "../Assets/Images/Add-ons/Ribbon-Gift-Wrap.png"
import roseBouquet from "../Assets/Images/Add-ons/Rose-Bouquet.png"
import sparklerSet from "../Assets/Images/Add-ons/Sparkler-Set.png"

const normalize = value => String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")

const mappedImages = [
    ["birthdaycandles", birthdayCandles],
    ["candlespack", birthdayCandles],
    ["candles", birthdayCandles],
    ["goldcaketopper", goldCakeTopper],
    ["caketopper", goldCakeTopper],
    ["chocolatepack", chocolatePack],
    ["chocolate", chocolatePack],
    ["celebrationcard", celebrationCard],
    ["card", celebrationCard],
    ["sparklerset", sparklerSet],
    ["sparkler", sparklerSet],
    ["ribbongiftwrap", ribbonGiftWrap],
    ["giftwrap", ribbonGiftWrap],
    ["ribbon", ribbonGiftWrap],
    ["rosebouquet", roseBouquet],
    ["bouquet", roseBouquet],
    ["roses", roseBouquet],
    ["numbercandle", numberCandle],
    ["number", numberCandle]
]

export const getAddOnImage = addon => {
    const apiImage = addon.imageUrl || addon.imageURL || addon.photoUrl || addon.image
    if (apiImage) return apiImage

    const name = normalize(addon.name)
    return mappedImages.find(([key]) => name.includes(key))?.[1] || birthdayCandles
}
