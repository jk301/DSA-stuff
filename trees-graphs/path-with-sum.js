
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
    function oldPathSumValue (value) {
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


    // same idea as above but now the path is kept as a part of recursion
    function pathSumValue (node = root, target) {
        if (!node) return 

        // all the valid paths will be pushed here
        const results = [] 

        // same pre-order but proper cleanup (removing parent nodes after their child returns)
        // also the sum is passed on through
        function dfsPathCheck (node, sum, path) {
            // pre-order
            if (!node) return 

            sum += node.value
            path.push(node.value)

            if (sum === target) {
                results.push([...path])
            }

            dfsPathCheck(node.left, sum, path)
            dfsPathCheck(node.right, sum, path) 

            // cleaning up after both children return
            path.pop()
        }


        // BFS through the tree
        const queue = [node]
        while (queue.length !== 0) {
            const curr = queue.shift()

            // on every node of the tree we check
            dfsPathCheck(curr, 0, [])

            if (curr.left) queue.push(curr.left)
            if (curr.right) queue.push(curr.right)
        }

        return results.length > 0 ? results : null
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
        pathSumValue, 
        root
    }
}

// Driver
const arr = [1, 2, 3, 4, 5, -2, 7, 8, 9] 

const tree = Tree(arr)

tree.printTree()

// no need to provide tree (defaults to its inner root)
console.log(tree.pathSumValue(undefined, 10)) 
