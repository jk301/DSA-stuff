
const str = 'junaid'

function strComp (str) {
    const compMap = new Map()

    for (let c of str) {
        let alr = compMap.get(c)
        if (alr) {
            compMap.set(c, ++alr)
        } else {
            compMap.set(c, 1)
        }
        
    }

    let result = ''
    for (const [key, val] of compMap) {
        result += key + val
    }
    
    return result.length < str.length ? result : str
}

console.log(strComp(str))