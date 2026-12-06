
const str = 'junaid'

function revArr (str) {
    
    const temp = new Array(str.length)

    for (let i = 0; i < str.length; i++) {
        temp[i] = str[ str.length - i - 1]
    }

    return temp
}

console.log(revArr(str.split('')))