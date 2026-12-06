const name = "My name is junaid khan"

function URLify (string) {
    if (string.length === 0) return -1
    let newStr = ''

    for (let char of string) {
        if (char === ' ') {
            newStr += '%20'
        } else {
            newStr += char
        }
    }

    return newStr
}

console.log(URLify(name))