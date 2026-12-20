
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

    function uniqueArrays (arr) {
        const seen = new Map() 

        for (let sub of arr) {
            const key = JSON.stringify(sub) 
            if (!seen.get(key)) {
                seen.set(key, sub)
            }
        }

        return Array.from(seen.values())
    }
    
    // This is beautiful to me
    function allSequence (node = root, pre, inOrder, post) {
        if (node === null) return 

        pre.push(node.value)

        allSequence(node.left, pre, inOrder, post) 

        inOrder.push(node.value) 

        allSequence(node.right, pre, inOrder, post) 

        post.push(node.value)   
    }

    // creates all order sequences and returns as arrays
    function allOrder (node = root) {
        const all = new Array() 

        const inOrder = []
        const pre = [] 
        const post = []

        allSequence(node, pre, inOrder, post)

        all.push(inOrder)
        all.push(pre) 
        all.push(post)

        return all
    } 

    // creates all combination of all those orders (usually 6)
    function AllBSTSequence (node = root) {
        const leftAll = allOrder(node.left)
        const rightAll = allOrder(node.right) 

        const allCombo = []

        for (let i = 0; i < 3; i++) {
            const leftRight = [node.value, ...leftAll[i], ...rightAll[i]]
            const rightLeft = [node.value, ...rightAll[i], ...leftAll[i]]

            allCombo.push(leftRight)
            allCombo.push(rightLeft)
        }

        // only store original arrays
        const result = uniqueArrays(allCombo)

        return result
    }


    return {
        printTree, 
        allOrder, 
        inOrder, 
        preOrder, 
        postOrder,
        AllBSTSequence 

    }
}

// Driver
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9] 
const simple = [1, 2, 3]

const tree = Tree(arr)

tree.printTree()

console.log(tree.AllBSTSequence())
