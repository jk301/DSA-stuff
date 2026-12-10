
function stack () {
    const arr = []
    // Keeping a parallel minimum of the normal stack 
    const minArr = []

    function push (item) { 
        if (minArr.length === 0 || minArr[minArr.length - 1] > item) {
            minArr.push(item)
        } else {
            minArr.push(minArr[minArr.length - 1])
        }

        arr.push(item)  
    }

    function pop () {
        if (isEmpty()) return null
        // Popping at each normal stack pop because it runs in parallel &
        // and it maintains the min of normal stack up until point
        minArr.pop()

        return arr.splice(arr.length - 1, 1)
    }

    function peek () {
        return arr[arr.length - 1] 
    }

    function isEmpty () {
        const item = arr.reduce(a => ++a, 0) 
        return item >= 1 ? false : true 
    }

    function min () {
        return minArr[minArr.length - 1] 
    }

    return {
        push, 
        pop, 
        peek, 
        isEmpty, 
        min
    }
}

const s = stack()

s.push(5)
s.push(8) 
s.push(3)
// 3
console.log(s.min())
s.pop()
// 5
console.log(s.min())