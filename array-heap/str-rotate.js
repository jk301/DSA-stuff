
const str = 'junaid'
const check = 'aidjun'

function isRotated (s1, s2) {
    if (s1.length !== s2.length) return false

    return isSubstring(s1 + s1, s2)
}

console.log(isRotated(str, check))

// const str = 'brbrbrbbrbrjunbrbrbrb'
// const sub = 'juna'

function isSubstring (str, sub) {
    if (sub === '') return true
    for (let i = 0; i <= (str.length - sub.length); i++) {
        if (str[i] === sub[0]) {
            for (let j = 0; j < sub.length; j++) {
                if (str[i + j] === sub[j]) {
                    if (j === sub.length - 1) return true
                } else {
                    break
                }
            }
        }
    }

    return false
}

// console.log(isSubstring(str, sub))