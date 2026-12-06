const word = 'heo'

function isUnique (word) {
    const mem = []

    for (let char of word) {
        if (mem.includes(char)) return false
        mem.push(char)
    }

    return true
}

console.log(isUnique(word))