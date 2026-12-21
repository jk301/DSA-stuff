
function Node (value) {
    return {
        value, 
        left: null, 
        right: null 
    }
}

function Tree () {
    let root = null 

    function insert (value) {
        if (root === null) {
            root = Node(value)
            console.log(`Root: ${value}`)
        } else {
            const queue = new Array() 
            queue.push(root) 
            while (queue.length !== 0) {
                const curr = queue.shift() 

                if (curr.left === null) {
                    const newNode = Node(value)
                    curr.left = newNode
                    console.log(`Inserted: ${value}`)
                    break
                } else if (curr.right === null) {
                    const newNode = Node(value)
                    curr.right = newNode 
                    console.log(`Inserted: ${value}`)
                    break
                } else {
                    if (curr.left) queue.push(curr.left) 
                    if (curr.right) queue.push(curr.right)
                }
            }
        }

        printTree()
    }

    function find (value) {
        if (root === null) return null 

        const queue = new Array() 
        queue.push(root)
        while(queue.length !== 0) {
            const curr = queue.shift()

            if (curr.value === value) return curr
             
            if (curr.left) queue.push(curr.left) 
            if (curr.right) queue.push(curr.right)
        }

        return false
    }

    function del () {
        if (root === null) return null 

        const queue = new Array() 
        queue.push(root)
        // got the node that needs to be deleted 
        let curr = null
        while(queue.length !== 0) {
            curr = queue.shift()
             
            if (curr.left) queue.push(curr.left) 
            if (curr.right) queue.push(curr.right)
        }

        console.log({curr})

        // now find the node that its a child of 
        const second = new Array()
        second.push(root)
        while (second.length !== 0) {
            const cur = second.shift() 

            if (cur.left === curr) {
                cur.left = null
                console.log(`${curr.value} deleted`) 
                break
            } else if (cur.right === curr) {
                cur.right = null
                console.log(`${curr.value} deleted`) 
                break
            }

            if (cur.left) second.push(cur.left) 
            if (cur.right) second.push(cur.right)            
        }


        printTree()
        return curr
    } 

    function delVal (value) {
        // TODO: delete a specific node
    }

    function getRandomNode () {
        if (root === null) return null
        const rand = Math.floor(Math.random() * countNodes(root)) 
        // BFS through until we match random count

        const queue = new Array() 
        queue.push(root)
        let count = 0
        while (queue.length !== 0) {
            const curr = queue.shift()

            if (count === rand) return curr

            count++
            if (curr.left) queue.push(curr.left) 
            if (curr.right) queue.push(curr.right)
        }
        // shouldn't reach here (dead)
        return false
    }

    // counts all the nodes recursively 
    function countNodes (node) {
        if (node === null) return 0 
        return 1 + countNodes(node.left) + countNodes(node.right)
    }

    // Picked this up from the web (visualizes the tree, which is nice)
    function printTree (node = root, prefix = '', isLeft = true) {
        if (node === null || node === undefined) {
            return;
        }

        printTree(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
        printTree(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }

    return {
        insert, 
        find, 
        del, 
        getRandomNode, 
        printTree, 
    }
}

// Driver
const tree = Tree()

tree.insert(1)
tree.insert(2)
tree.insert(3)
tree.insert(4)
tree.insert(5) 
tree.insert(6) 
tree.insert(7)

// find node with value 2
// console.log(tree.find(2))
// delete the rightmost node (which is 7 here), also returns the node
// tree.del()
// tree.del()
// tree.del()

console.log('Get Random node')
console.log(tree.getRandomNode())
