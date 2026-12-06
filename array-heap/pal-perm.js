
function isPerPal (str) {

    // all frequency of chars
    const strMap = new Map()
    for (let c of str) {
        let val = strMap.get(c)
        if (val) {
            strMap.set(c, ++val)
        } else {
            strMap.set(c, 1)
        }
    }

    console.log(strMap)

    // check for odd (just 1)
    let odd = false
    for (const [key, val] of strMap) {
        if (val % 2 !== 0) {
            if (odd) return false
            odd = true
        }
    }

    return true

}

const str = 'rraacceeab'
console.log(isPerPal(str))