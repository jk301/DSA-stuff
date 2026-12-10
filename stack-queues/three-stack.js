// Desc: In Js the arrays are dynamic so the cap check is to be done manually, 
// the array gets spliced into 3 arr and gets called for each with its own instance
const arr = new Array(12)
const oneThird = arr.length / 3

const first = arr.splice(0, oneThird)
const second = arr.splice(0, oneThird)
const third = arr.splice(0, oneThird)

console.log(first, second, third)

// I'll be using this as a template for others
function stack (arr) {
    const initLen = arr.length

    function push (item) {
        const len = arr.reduce((acc) => acc + 1, 0)
        if (len < initLen) {
            arr.push(item)    
        } else {
            return - 1
        }
    }

    function pop () {
        if (isEmpty()) return null
        let last = arr.splice(arr.length - 1, 1)

        return last
    }

    function peek () {
        return arr[arr.length - 1]
    }

    function isEmpty () {
        // arr.length won't work be cause it does have a capacity which is just empty, so a reduce
        const item = arr.reduce(a => ++a, 0)
        return item >= 1 ? false : true
    }

    return {
        push, 
        pop, 
        peek, 
        isEmpty
    }
}

const myStk1 = stack(first)
const myStk2 = stack(second)
const myStk3 = stack(third)

// First stack ops
console.log(myStk1.isEmpty())
myStk1.push(1)
console.log(myStk1.isEmpty())
myStk1.push(2)
myStk1.push(3)
myStk1.push(4)
// 5 won't be put on stack (cap is 4)
myStk1.push(5)
console.log(myStk1.peek())

// Second stack ops
console.log(myStk2.isEmpty())
myStk2.push(5)
console.log(myStk2.isEmpty())
myStk2.push(6)
myStk2.push(7)
myStk2.push(8)
// 9 won't be put on stack (cap is 4)
myStk2.push(9)
console.log(myStk2.peek())


