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

    function partitionAt (val) {

        let lessHead = null, lessTail = null 
        let equalHead = null, equalTail = null 
        let moreHead = null

        let curr = head 

        while (curr !== null) {
            if (curr.value < val) {
                if (!lessHead) {
                    lessHead = lessTail = appendToHead(curr.value, lessHead)    
                } else {
                    lessTail = appendToHead(curr.value, lessHead)
                } 
                curr = curr.nextNode
            } else if (curr.value === val) {
                if (!equalHead) {
                    equalHead = equalTail = appendToHead(curr.value, equalHead)    
                } else {
                    equalTail = appendToHead(curr.value, equalHead)
                }
                curr = curr.nextNode
            } else {
                if (!moreHead) {
                    moreHead = appendToHead(curr.value, moreHead)
                } else {
                    appendToHead(curr.value, moreHead)
                }
                curr = curr.nextNode
            }
        }

        const finalPart = connHead(lessHead, lessTail, equalHead, equalTail, moreHead)
        
        console.log(toString(finalPart))

        function connHead(h1, t1, h2, t2, h3) {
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


        // Its not needed (bcs we have the tail) but its here for convenience sake (copied from up above) 
        function appendToHead (value, h) {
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



        function toString(head) {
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
        partitionAt
    }
}
