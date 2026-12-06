
const init = 'pale'
const ch = 'jake'

function oneEditReq (a, b) {
    if (a === b) return 'is same'
    if (a.length - b.length > 1 || a.length - b.length < -1) return false

    let found = false
    let i = 0, j = 0
    
    while (i < a.length && j < b.length) {
        console.log(a[i], b[j])
        if (a[i] !== b[j]) {
            // console.log(a[i], b[j])
            if (found) return false
            found = true

            if (a.length === b.length) {
                i++
                j++
            } else {
                i++
            }
        } else {
            i++
            j++
        }
    }

    return true
}

console.log(oneEditReq(init, ch))
