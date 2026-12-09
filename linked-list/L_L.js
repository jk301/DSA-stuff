export function Node (value = null) {
    return {
        value,
        nextNode : null
    }
}

export function linkedList () {
    let head = null

    function append (value) {
        const newNode = Node(value)
        // assign to head if it is the first one
        if (!head) {
            head = newNode
            return 
        }
        // assigning nextNode value
        let curr = head
        while(curr.nextNode !== null) {
            curr = curr.nextNode
        }
        
        // after it has found the last node
        // the new nod is assigned to the nextNode of it
        curr.nextNode = newNode
    }

    function prepend (value) {
        const newNode = Node(value)
        // same case
        if (!head) {
            head = newNode
            return
        }

        newNode.nextNode = head
        head = newNode
    }

    function size () {
        if (!head) {
            return 0
        }

        let count = 0
        let current = head
        while (current !== null) {
            count++
            current = current.nextNode
        }
        return count
    }

    function getHead () {
        if (!head) return undefined
        return head.value
    }

    function getTail () {
        if (!head) return undefined

        let curr = head
        while (curr.nextNode !== null) {
            curr = curr.nextNode
        }
        return curr.value
    }

    function at (val) {
        if (val < 0 || !head || typeof val !== "number") return undefined

        let count = 0
        let curr = head
        while (count !== val) {
            if (curr.nextNode === null) return undefined
            curr = curr.nextNode
            count++
        }
        return curr.value
    }

    function contains (val) {
        if (!head) return false

        let curr = head
        while(curr !== null) {
            if (val === curr.value) return true
            curr = curr.nextNode
        }
        return false
    }

    function findIndex (val) {
        if (!head) return -1

        let count = 0
        let curr = head
        while (curr !== null) {
            if (curr.value === val) {
                return count
            }
            count++
            curr = curr.nextNode
        }
        return -1
    }

    function pop () {
        if (!head) return undefined

        let deleted = head.value
        head = head.nextNode
        return deleted
    }

    function toString() {
        if (!head) {
            return ""
        }

        let curr = head
        let str = ""
        while (curr !== null) {
            str += `( ${curr.value} ) -> `
            curr = curr.nextNode
        }
        str += `null`
        return str
    }

    function insertAt (index, ...values) {
        if (index < 0) throw new RangeError

        if (index === 0) {
            if (values.length === 0) return
            let newHead = null
            let last = null

            for (let i = 0; i < values.length; i++) {
                const newValue = Node(values[i])
                if (!newHead) {
                    newHead = newValue
                    last = newValue
                    continue
                } else {
                    last.nextNode = newValue
                    last = newValue
                }
            }

            last.nextNode = head
            head = newHead
            return
        }

        let count = 0
        let curr = head
        while (curr !== null) {
            if (index - 1 === count) {
                let lastInserted = curr
                for (let i = 0; i < values.length; i++) {
                    const newValue = Node(values[i])
                    newValue.nextNode = lastInserted.nextNode
                    lastInserted.nextNode = newValue
                    lastInserted = newValue
                }
                return 1

            }
            count++
            curr = curr.nextNode
        }
        throw new RangeError
    }

    function removeAt (index) {
        if (!head) return undefined
        if (index < 0) throw new RangeError

        if (index === 0) {
            let removed = head.value
            head = head.nextNode
            return removed
        }

        let count = 0
        let curr = head
        let last = null

        while (curr !== null) {
            if (count === index) {
                last.nextNode = curr.nextNode
                return curr.value
            }
            count++
            last = curr
            curr = curr.nextNode
        }
        throw new RangeError
    }



    // BOOK CHALLENGES


    // some repeated functions

     function _appendToHead (value, h) {
            const newNode = Node(value)
            // assign to head if it is the first one
            if (!h) {
                h = newNode
                return h
            }
            // assigning nextNode value
            let curr = h
            while(curr.nextNode !== null) {
                curr = curr.nextNode
            }
            
            // after it has found the last node
            // the new nod is assigned to the nextNode of it
            curr.nextNode = newNode

            return newNode
        }

    function _toString(head) {
        if (!head) {
            return ""
        }

        let curr = head
        let str = ""
        while (curr !== null) {
            str += `( ${curr.value} ) -> `
            curr = curr.nextNode
        }
        str += `null`
        return str
    }

    function _connHead(h1, t1, h2, t2, h3) {
        let mergedHead = null;
        let mergedTail = null;

        if (h1) {
            mergedHead = h1;
            mergedTail = t1;
        }

        if (h2) {
            if (!mergedHead) {
                mergedHead = h2;
            } else {
                mergedTail.nextNode = h2;
            }
            mergedTail = t2;
        }

        if (h3) {
            if (!mergedHead) {
                mergedHead = h3;
            } else {
                mergedTail.nextNode = h3;
            }
        }

        return mergedHead;
    }

    // 2.1
    function removeDup () {
        const occur = new Map()

        let curr = head
        
        while(curr !== null) {
            // setting frequency of items
            let exist = occur.get(curr.value)
            exist ? occur.set(curr.value, ++exist) : occur.set(curr.value, 1)

            curr = curr.nextNode
        }

        let index = 0
        let curr2 = head 

        while(curr2 !== null) {
            let item = occur.get(curr2.value)
            if (item > 1) {
                removeAt(index)
                occur.set(curr2.value, item <= 0 ? 0 : --item)
            }

            curr2 = curr2.nextNode
            index++
        }

    }

    // 2.2
    function kthToLast (num) {
        // Two pointer sol
        let fast = head
        let kth = head

        // Sets up a gap of num from head to fast node 
        while (num-- > 0) {
            if (fast === null) return -1
            fast = fast.nextNode
        }

        while (fast !== null) {
            fast = fast.nextNode
            kth = kth.nextNode
        }

        return kth.value

        // Naive

        // To know the size
        // let curr = head
        // let size = 0
        // while (curr !== null) {
        //     ++size
        //     curr = curr.nextNode
        // }

        // if (num > size) return -1

        // curr = head    
        // for (let i = 0; i < size - num; i++) {
        //     curr = curr.nextNode
        // }

        // return curr.value
    }

    // 2.4
    function partitionAt (val) {

        let lessHead = null, lessTail = null 
        let equalHead = null, equalTail = null 
        let moreHead = null

        let curr = head 

        while (curr !== null) {
            if (curr.value < val) {
                if (!lessHead) {
                    lessHead = lessTail = _appendToHead(curr.value, lessHead)    
                } else {
                    lessTail = _appendToHead(curr.value, lessHead)
                } 
                curr = curr.nextNode
            } else if (curr.value === val) {
                if (!equalHead) {
                    equalHead = equalTail = _appendToHead(curr.value, equalHead)    
                } else {
                    equalTail = _appendToHead(curr.value, equalHead)
                }
                curr = curr.nextNode
            } else {
                if (!moreHead) {
                    moreHead = _appendToHead(curr.value, moreHead)
                } else {
                    _appendToHead(curr.value, moreHead)
                }
                curr = curr.nextNode
            }
        }

        const finalPart = _connHead(lessHead, lessTail, equalHead, equalTail, moreHead)
        
        console.log(toString(finalPart))
        
    }

    // 2.5
    function sumLists () {
        // 2 lists driver 

        let head1 = null 
        let head2 = null

        const first = [7, 1, 6] 
        const sec = [5, 9, 2] 

        for (let i = 0; i < first.length; i++) {
            if (head1 === null) {
                head1 = _appendToHead(first[i], head1)
            } else {
                _appendToHead(first[i], head1)
            }
        }

        for (let i = 0; i < sec.length; i++) {
            if (head2 === null) {
                head2 = _appendToHead(sec[i], head2)
            } else {
                _appendToHead(sec[i], head2)
            }
        }

        console.log(_toString(head1))
        console.log(_toString(head2))

        // sol time

        // This is naive
        // i think better one would be to just calculate on the go using parallel pointers (we'll see)
        const arr1 = []
        const arr2 = [] 

        let curr = head1 
        while (curr !== null) {
            arr1.push(`${curr.value}`)
            curr = curr.nextNode
        }
        curr = head2
        while (curr !== null) {
            arr2.push(`${curr.value}`)
            curr = curr.nextNode
        }
        const num1 = Number(arr1.reverse().join(''))
        const num2 = Number(arr2.reverse().join(''))

        const finalnum = num1 + num2

        const finalArr = String(finalnum).split('').reverse()

        // adding is done
        // now adding this into a new list and return / show it

        let finalHead = null 

        for (let i = 0; i < finalArr.length; i++) {
            if (finalHead === null) {
                finalHead = _appendToHead(finalArr[i], finalHead)
            } else {
                _appendToHead(finalArr[i], finalHead)
            }
        }

        console.log(_toString(finalHead))
    }

    // 2.6 
    function isPalin () {
        const palArr = new Array()

        // All items is in Array
        let curr = head
        while (curr !== null) {
            palArr.push(curr.value)
            curr = curr.nextNode
        }

        if (palArr.join('') !== palArr.reverse().join('')) return false

        return true
    }

    // 2.7 
    function doesIntersect () {
        // 2 lists driver (intersect at 8, 5)
       let head1 = null, tail1 = null
       let head2 = null, tail2 = null
       let interHead = null 

        const first = [4, 1] 
        const sec = [5, 6, 1] 
        const interArr = [8, 5]

        // intersect list

        for (let i = 0; i < interArr.length; i++) {
            if (interHead === null) {
                interHead = _appendToHead(interArr[i], interHead)
            } else {
                _appendToHead(interArr[i], interHead)
            }
        }

        for (let i = 0; i < first.length; i++) {
            if (head1 === null) {
                head1 = tail1 =  _appendToHead(first[i], head1)
            } else {
                tail1 = _appendToHead(first[i], head1)
            }
        }

        for (let i = 0; i < sec.length; i++) {
            if (head2 === null) {
                head2 = tail2 = _appendToHead(sec[i], head2)
            } else {
                tail2 = _appendToHead(sec[i], head2)
            }
        }

        // Attach third list to both tails (same ref)
        tail1.nextNode = interHead
        tail2.nextNode = interHead

        // console.log(_toString(head1))
        // console.log(_toString(head2))
        // console.log(_toString(interHead))

        // sol (naive prob)

        let curr = head1 
        while (head1 !== null) {
            // nested loop for each list - 1's items O(n * m c)
            let curr2 = head2 
            while (curr2 !== null) {
                if (curr === curr2) return {Node: curr}
                curr2 = curr2.nextNode
            }

            curr = curr.nextNode
        }

        return false
    }

    // 2.8
    function isLooped () {

        // Setting up a circular linked list
        let cHead = null 
        if (cHead === null) {
            cHead = _appendToHead("a", cHead)
        }
        _appendToHead("b", cHead)
        const cirRef = _appendToHead("c", cHead)
        _appendToHead("d", cHead)
        const lastNode = _appendToHead("e", cHead)
        lastNode.nextNode = cirRef

        // Setting up a normal list

        const normal = [1, 2, 2, 4, 5, 6]
        let norHead = null

        for (let num of normal) {
            if (norHead === null) {
                norHead = _appendToHead(num, norHead)
            } else {
                _appendToHead(num, norHead)
            }
        }

        // sol (naive) 
        const listMap = new Map()

        let curr = cHead
        while (curr !== null) {
            if (listMap.get(curr)) {
                return {node: curr}
            }
            listMap.set(curr, true)
            curr = curr.nextNode
        }

        return false

    }


    return {
        append,
        prepend,
        size,
        getHead,
        getTail,
        at,
        contains,
        findIndex,
        pop,
        toString,
        insertAt,
        removeAt, 
        removeDup, 
        kthToLast, 
        partitionAt, 
        sumLists, 
        isPalin, 
        doesIntersect, 
        isLooped
    }
}
