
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

    function allNodes (node = root) {
        const arr = new Array() 
        
        if (node === null) return arr

        function inOrder (node = root) {
            if (node !== null) {
                inOrder(node.left) 
                arr.push(node) 
                inOrder(node.right)
            }
        } 

        inOrder()

        return arr
    }

    function firstCommon (n1, n2) {
        // TODO: find the first common ancestor given 2 nodes 
        // no parent prop here

        // recursively look for the right node and push the path nodes
        function rootToNode (root = root, node, arr) {
            if (root === null) return false

            // if node is not null, it is pushed regardless whether its the right one or not
            // for further recursive traversal
            arr.push(root)

            // if its the node then return true 
            // (which in turn returns the next line after this to true) 
            // (which keeps the path node in the array)
            if (root === node) return true

            // This is the meaty stuff 
            // we recurse both side of a node, 
            // if any of them returned true (could be because of more nodes to traverse or found the right node)
            // the node is kept in the array and we go back to a previous node
            if (rootToNode(root.left, node, arr) || rootToNode(root.right, node, arr)) {
                return true
            }

            // if the above conditional returns false (both) 
            // (because there are no nodes to travel & the nodes didn't match) 
            // then we pop the array
            arr.pop()

            // then we return this side (whichever) of the recursion to be false
            return false
        }

        const arr1 = [] 
        const arr2 = [] 

        rootToNode(root, n1, arr1)
        rootToNode(root, n2, arr2) 

        // we keep the last matched node and return
        let last = null
        for (let i = 0; i < Math.max(arr1.length, arr2.length); i++){
            if (arr1[i] === arr2[i]) {
                last = arr1[i]
            } else {
                return last
            }
        }

        return null             
    }

    
    return {
        printTree, 
        allNodes, 
        firstCommon
    }
}

// Driver
const arr = [2, 3, 6, 7, 8, 9, 0, 1] 

const tree = Tree(arr)
tree.printTree()

const nodes = tree.allNodes()

// ancestor of node 8 & node 1 is node 9 
// (when i say node 8 mean the node whose's value is 8)
console.log(tree.firstCommon(nodes[4], nodes[7]))


