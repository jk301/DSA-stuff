
function setOfStacks () {
    // Limit (one array can contain only 4 elements)
    const mainArr = [ new Array() ]
    let curr = 0

    function push (item) {
        const itemsInArr = mainArr[curr].reduce( a => ++a, 0) 

        if (itemsInArr === 4) {
            mainArr.push(new Array())
            ++curr
            mainArr[curr].push(item)
        } else {
            mainArr[curr].push(item)
        }
    }

    function pop () {
        let itemExist = false

        while (!itemExist) {
            const itemCount = mainArr[curr].reduce( a => ++a, 0) 

            if (itemCount >= 1) {
                const result = mainArr[curr].pop()
                itemExist = true
                return result
            } else {
                if (itemCount <= 0 ) {
                    --curr
                    if (curr < 0) {
                        curr = 0
                        return null
                    } else {
                        mainArr.pop()
                    }
                }
            }
        }
    }

    function popAt (index) {
        if (mainArr[index]) {
            if (mainArr[index].length <= 1) {
                const result = mainArr[index].pop()  
                mainArr.splice(index, 1)
                return result      
            } else {
                const result = mainArr[index].pop()
                return result ? result : null
            }
        }
    }

    function peek () {
        return mainArr[curr][mainArr[curr].length - 1]
    }

    function wholeArr () {
        return mainArr
    }

    return {
        push, 
        pop, 
        popAt, 
        peek, 
        wholeArr
    }

}

const st = setOfStacks()

st.push(1)
st.push(2)
st.push(3)
st.push(4) 
st.push(5)
st.push(6)
st.push(7)
st.push(8)
st.push(9)
st.push(10)

console.log(st.wholeArr())

// should be 10
console.log(st.peek())

// 10, 9, 8
console.log(st.pop())
console.log(st.pop())
console.log(st.pop())

console.log(st.wholeArr())
console.log(st.popAt(0))
console.log(st.popAt(0))
console.log(st.popAt(0))
console.log(st.wholeArr())
