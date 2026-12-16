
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
        // TODO: make a balanced tree unbalanced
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

        const r1 = Node(69)
        const r2 = Node(67)
        const r3 = Node(42)

        last.left = r1
        last.right = r2
        last.right.right = r3

        return
    }

    function countNodes (node) {
        if (node === null) return 0 
        return 1 + countNodes(node.left) + countNodes(node.right)
    }

    function isBalanced (r = root) {
        if (r === null) return false 

        // counts the nodes from both side
        const left = countNodes(r.left) 
        const right = countNodes(r.right) 

        // if they differ more than 1 then its not balanced
        if (left - right > 1 || left - right < -1) return false 
        
        return true
    }

    return {
        printTree, 
        unBalance, 
        isBalanced
    }
}

// Driver
const arr = [2, 3, 6, 7, 8, 9, 0, 1] 

const tree = Tree(arr)
tree.printTree()
console.log(tree.isBalanced())
tree.unBalance()
console.log('After unbalance')
tree.printTree()
console.log(tree.isBalanced())
