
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

        // Added parents prop to children
        if (newNode.left !== null) newNode.left.parent = newNode
        if (newNode.right !== null) newNode.right.parent = newNode

        return newNode
    }

    // This is the root of the tree
    root = _buildTree(array, 0, array.length - 1) 


    // This uses a helper function 
    function pathSumValue (value) {
        // where all the paths will be stored
        const main = new Array()

        // BFS through the tree
        const BFSQ = new Array()
        BFSQ.push(root)
        while (BFSQ.length !== 0) {
            // the 'current' root which we will traverse
            const currNode = BFSQ.shift()

            // the current node's run will be stored here
            const arr = new Array()

            // could be done better, this one declares itself again and again
            function allLeafPath (node) {
                if (node !== null) { 
                    // here we are pre-ordering through the tree
                    arr.push(node.value)

                    // getting the total value till now
                    const currVal = arr.reduce((a, i) => a + i , 0)

                    // if matches then push that path to main
                    if (currVal === value) {
                        const copy = [...arr] 
                        main.push(copy) 
                    }

                    // leaf node
                    if (node.left === null && node.right === null) {
                        // the leaf node is popped
                        arr.pop()
                        return 
                    }

                    if (node.left) allLeafPath(node.left)

                    // if it is the right side of the tree 
                    // then remove all elements and put root at front (starting over)
                    if (node.right === currNode.right) {
                        // empty the array
                        arr.length = 0 
                        // start from the root 
                        arr.push(currNode.value)
                    }

                    if (node.right) allLeafPath(node.right)
                }
            }

            allLeafPath(currNode)

            if (currNode.left) BFSQ.push(currNode.left) 
            if (currNode.right) BFSQ.push(currNode.right)
        }

        return main.length > 0 ? main : null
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
        printTree, 
        pathSumValue
    }
}

// Driver
const arr = [1, 2, 3, 4, 5, -2, 7, 8, 9] 

const tree = Tree(arr)

tree.printTree()

console.log(tree.pathSumValue(9))
