const w1 = 'hello'
const w2 = 'llohe'

function checkPerm (w1, w2) {
    if (typeof w1 !== 'string' || typeof w2 !== 'string') return -1
    const w1Map = new Map()
    for (let char of w1) {
        w1Map.set(char, true)
    }

    for (let char of w2) {
        if (!w1Map.get(char)) return false
    }

    return true
}

console.log(checkPerm(w1, w2))