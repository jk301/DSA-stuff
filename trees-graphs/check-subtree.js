
function Node (value) {
    return {
        value, 
        left: null, 
        right: null, 
    }
}

function Tree (array) {
    let root = null 

    function _buildTree (arr, start, end) {
        if (start > end) return null

        const mid = Math.floor((start + end) / 2)
        const newNode = Node(arr[mid])

        newNode.left = _buildTree(arr, start, mid - 1)
        newNode.right = _buildTree(arr, mid + 1, end)

        return newNode
    }

    // This is the root of the tree
    root = _buildTree(array, 0, array.length - 1) 

    // Picked this up from the web (visualizes the tree, which is nice)
    function printTree (node = root, prefix = '', isLeft = true) {
        if (node === null || node === undefined) {
            return;
        }

        printTree(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
        printTree(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    } 

    function inOrder (node = root) {
        if (node !== null) {
            inOrder(node.left) 
            console.log(node.value)
            inOrder(node.right)
        }
    } 

    function preOrder (node = root) {
        if (node !== null) {
            console.log(node.value)
            preOrder(node.left) 
            preOrder(node.right)
        }
    } 

    function postOrder (node = root) {
        if (node !== null) {
            postOrder(node.left) 
            postOrder(node.right) 
            console.log(node.value)
        }
    } 

    // First i thought that the tree should be referenced (not the case, value checking is better)
    function leftmostNode (node = root) {
        if (node !== null) {
            if (node.left === null) return node 
            return leftmostNode(node.left)
        }
    }

    function attachTree (T2) {
        const T1Last = leftmostNode(root) 
        if (T1Last !== null) {
            T1Last.left = T2
        } else {
            return null
        }
    }

    function checkSubtree (other) {
        // traverse (BFS) through the tree till you find the first matching node value
        const Q = new Array() 
        Q.push(root)

        while (Q.length !== 0) {
            const curr = Q.shift() 
            // if they match in value
            // then check both in parallel
            if (curr.value === other.value) {
                const currQueue = new Array() 
                const otherQueue = new Array() 

                currQueue.push(curr)
                otherQueue.push(other)

                while (otherQueue.length !== 0) {
                    const cur = currQueue.shift() 
                    const otherCur = otherQueue.shift() 

                    // pushing to queue first because of a && check later
                    // if we didn't then first shift and check would return true (it shouldn't)
                    if (cur.left) currQueue.push(cur.left)
                    if (cur.right) currQueue.push(cur.right) 

                    if (otherCur.left) otherQueue.push(otherCur.left)
                    if (otherCur.right) otherQueue.push(otherCur.right)

                    // if any value didn't match before reching the other's end then break out
                    if (cur.value !== otherCur.value) break

                    // if the last shifted value matched and other's queue is empty then it is a sub
                    if (cur.value === otherCur.value && otherQueue.length === 0) return true
                }

            }

            if (curr.left) Q.push(curr.left) 
            if (curr.right) Q.push(curr.right)
        }

        return false
    }

    return {
        printTree,  
        attachTree, 
        checkSubtree, 
        root
    }
}

// Driver
const without = [ 4, 5, 6, 7, 8, 9]
const wit = [1, 2, 3, 4, 5, 6, 7, 8, 9] 
const simple = [1, 2, 3]

// without
const t1= Tree(without) 
const t2 = Tree(simple)

console.log('Without any subtree')
t1.printTree()
console.log('------------------------')
t2.printTree()
console.log('------------------------')
console.log(t1.checkSubtree(t2.root))

console.log('------------------------')

// wth 
const t3= Tree(wit) 
const t4 = Tree(simple)

console.log('with subtree')
t3.printTree()
console.log('------------------------')
t4.printTree()
console.log('------------------------')
console.log(t3.checkSubtree(t4.root))

