
const mat = [
    [1, 2, 3, 4], 
    [5, 6, 7, 8], 
    [9, 10, 0, 11]
]

function zeroAdj (mat) {
    const n = mat.length
    const m = mat[0].length

    const copy = mat.map( arr => [...arr] )

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            if (mat[i][j] === 0) {
                copy[i].fill(0)
                for (let k = 0; k < n; k++) {
                    copy[k][j] = 0
                }
            }
        }
    }

    return copy
}

console.log(zeroAdj(mat))