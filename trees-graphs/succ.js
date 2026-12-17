
function Node (value) {
    return {
        value, 
        left: null, 
        right: null, 
        parent: null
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

    function inOrder (r = root) {
        if (r !== null) {
            console.log(r.value) 
            inOrder(r.right)
        }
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

    function successor (node) {
        // NOTE: each node has a link to its parent, also a BST
        // in-order successor 
        // All the logs are for my sanity

        if (!node.right) {
            // Only one element (BST stays true)
            if (!node.parent) return null

            // If its the left node and parent val is greater (parent is successor)
            if (node.parent.value > node.value) {
                return node.parent
            } else {
                // Going up the parent hill
                let curr = node
                while (true) {
                    const p = curr.parent 

                    // If parent val is greater then return parent (parent is successor)
                    if (p.value > node.value) {
                        return p
                    } else {
                        // if not, then next parent on the block
                        curr = p
                    }

                    // reached root
                    if (!p.parent) {
                        // This triggers if the node is the right-most element of the right tree (no successor)
                        if (p.value < node.value) {
                            return null
                        } 
                        // If this was just a binary tree
                        // and we have to return the next in-order element
                        // then we have to run a in-order on the right tree
                        // Because this question assums we have a BST 
                        // i'll not do it :)
                    } 
                }
            }
        } else {
            // if all goes well (first run)
            return node.right
        }
    }


    return {
        printTree, 
        unBalance, 
        allNodes, 
        successor, 
        inOrder
    }
}

// Driver
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9] 

const tree = Tree(arr)

tree.printTree()

const nodes = tree.allNodes()

// node 4 successor -> node 5
console.log(tree.successor(nodes[3])) 

// node 9 successor -> null (right most element)
console.log(tree.successor(nodes[8]))

// yay