
const img = [
    [0, 1, 0, 0], 
    [0, 2, 0, 0], 
    [0, 3, 0, 0], 
    [0, 4, 0, 0]
]


function rotate90 (arr) {
    const nLen = arr.length
    const mLen = arr[0].length

    const newArr = new Array(nLen).fill(0).map(() => new Array(mLen).fill(0))

    for (let i = 0; i < nLen; i++) {
        for (let j = 0; j < mLen; j++) {
            newArr[j][nLen - i - 1] = arr[i][j]
        }
    }

    return newArr
}

console.log(rotate90(img))