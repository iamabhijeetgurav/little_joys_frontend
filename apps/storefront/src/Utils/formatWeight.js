// Cake weights come from the backend in grams (500, 1000, 2000 ...).
export const formatWeight = (grams) => {
    const weight = Number(grams)
    if (!weight) return ''
    return `${weight / 1000} Kg`
}
