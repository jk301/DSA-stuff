
function sortedStack () {
    let main = []
    let temp = []

    function push (item) {
        main.push(item)
    }

    function sort () {

        while (main.length > 0) {
            // initial case
            if (temp.length === 0) {
                temp.push(main.pop())
                continue
            } 

            if (main[main.length -1 ] <= temp[temp.length - 1]) {
                temp.push(main.pop())
            } else { 
                // this hold becomes a pivot 
                // that moves any lower (than it) items from temp to main 
                // until it fits into temp (got something higher than itself)
                const hold = main.pop()

                let cond = true 
                while (cond) {
                    if (hold < temp[temp.length - 1]) {
                        temp.push(hold)
                        cond = false
                    } else {
                        main.push(temp.pop())
                    }
                }
            }
        }

        main = temp
        temp = []
    }

    function pop () {
        const result = main.pop()
        return result ? result : null
    }

    function peek () {
        const result = main[main.length - 1]
        return result ? result : null
    }

    function isEmpty () {
        return main.length ? false : true
    }

    return {
        push, 
        pop, 
        peek, 
        isEmpty, 
        sort
    }
}

const st = sortedStack()
// 41, 3, 32, 2, 11
st.push(11)
st.push(2)
st.push(32)
st.push(3)
st.push(41)

console.log('Before sort peek')
console.log(st.peek())

st.sort()

console.log('After sort peek')
console.log(st.peek())

console.log('popping')
console.log(st.pop())
console.log(st.pop())
console.log(st.pop())
console.log(st.pop())
console.log(st.pop())
