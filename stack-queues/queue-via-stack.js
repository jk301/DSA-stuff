

function myQueue () {
    const stk1 = []
    const stk2 = [] 

    function push (item) {
        return stk2.push(item)
    }

    function pop () {
        if (stk1.length !== 0) {
            return stk1.pop()
        }

        if (stk2.length !== 0) {
            while (stk2.length !== 0) {
                stk1.push(stk2.pop())
            }
            return stk1.pop()
        } else {
            return null
        }

    }

    function peek () {
        // This could be a length check
        const itemCount1 = stk1.reduce(a => ++a, 0)
        const itemCount2 = stk2.reduce(a => ++a, 0)
        if (!itemCount1 && !itemCount2) {
            return null
        } else if (!itemCount1 && itemCount2) {
            while (stk2.length !== 0) {
                stk1.push(stk2.pop())
            }
            return stk1[stk1.length - 1]
        } else if (itemCount1) {
            return stk1[stk1.length - 1]
        }
    }

    function isEmpty () {
        return !stk1.length && !stk2.length ? true : false
    }

    function log () { console.log({stk1, stk2}) }


    return {
        push, 
        pop, 
        peek, 
        isEmpty, 
        log
    }
}

const myQ = myQueue()

myQ.push(3)
myQ.push(4)
myQ.push(5)
myQ.log()
// popped 3
console.log(myQ.pop())
myQ.log()

myQ.push(6)
myQ.push(7)
myQ.push(8)
myQ.push(9)
myQ.log()
// 4
console.log(myQ.peek())
// 4
console.log(myQ.pop())
// 5
console.log(myQ.pop())
// 6
console.log(myQ.pop())
// 7, 8, 9 left
myQ.log()