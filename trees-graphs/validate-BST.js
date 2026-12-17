
function Node (value) {
    return {
        value, 
        left: null, 
        right: null 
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

    function unBalance (r = root) {
        // TODO: make a balanced tree unbalanced (for now just BST -> not a BST)
        // BFS till last node and just pushing randoms 

        const Q = []
        Q.push(r)

        let last = null
        while (Q.length !== 0) {
            const curr = Q.shift()
            last = curr

            if (curr.left) Q.push(curr.left) 
            if (curr.right) Q.push(curr.right)
        }

        const r1 = Node(0)
        last.left = r1

        return
    }

    function isBST (node = root, min = -Infinity, max = Infinity) {
        // if a node is leaf node it will return true
        if (node === null) return true 
        // constraint check again set max and mins
        if (node.value < min || node.value > max) return false 
        // recurse both side and return true if both side comes back true
        return isBST(node.left, min, node.value - 1) && isBST(node.right, node.value + 1, max)
    }

    return {
        printTree, 
        unBalance, 
        isBST
    }
}

// Driver
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9] 

const tree = Tree(arr)

tree.printTree()

console.log(tree.isBST()) 

tree.unBalance()

tree.printTree()

console.log(tree.isBST()) 