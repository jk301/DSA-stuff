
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

    function inOrder (r = root) {
        if (r !== null) {
            inOrder(r.left) 
            console.log(r.value) 
            inOrder(r.right)
        }
    } 

    function listOfDepths (r = root) {
        if (r === null) return null
        // We'll store each depth's value into this (nested arrays)
        const levels = [] 

        // This queue is used to store the node and its depth,  
        // and its iterated through (BFS) for adding into appr. level array
        const queue = [[r, 0]] 

        for (let i = 0; i < queue.length; i++) {
            // we are going to destructure the queue element which contains the node and its depth
            const [node, depth] = queue[i]
            //  we'll create a new array at [depth] in level (if it doesn't exist already)
            // this is where we will store each value in its nested depth array
            if (!levels[depth]) levels[depth] = new Array()

            // Value pushed into the appr. depth array
            levels[depth].push(node.value)

            // now we'll add adjacent nodes into the array for further parsing of the tree
            // depth will be incremented as needed, which will create new arrays in levels (indicating new depth)
            // array pushed into queue will follow the same queue pattern above [node, depth]
            if (node.left) queue.push([node.left, depth + 1]) 
            if (node.right) queue.push([node.right, depth + 1])
        }

        return levels
    }

    function LLdepths () {
        const levels = listOfDepths(root)
        // if no levels are created exit
        if (levels.length <= 0) return null 

        const linkedLists = new Array() 

        function LNode (value) {
            return {
                value, 
                next: null 
            }
        }

        for (let list of levels) {
            let head = null
            for (let item of list) {
                if (head === null) {
                    head = LNode(item)
                    linkedLists.push(head)
                } else {
                    const newNode = LNode(item) 
                    head.next = newNode 
                    head = head.next
                }
            } 
            head = null 
        }

        return linkedLists
    }


    return {
        printTree, 
        inOrder, 
        listOfDepths,
        LLdepths
    }
}

function printLL (head) {
    let str = ''
    while (head !== null) {
        str += `(${head.value}) -> ${head.next === null ? 'null' : ''}`

        head = head.next
    }

    return str
}


// Driver
const arr = [2, 3, 4, 5, 6, 8, 9] 

const tree = Tree(arr)
tree.printTree()

console.log(tree.listOfDepths())

const lists = tree.LLdepths()

for (let head of lists) {
    console.log(printLL(head))
}

