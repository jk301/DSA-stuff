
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

    root = _buildTree(array, 0, array.length - 1) 

    function printTree (node = root, prefix = '', isLeft = true) {
        if (node === null || node === undefined) {
            return;
        }

        printTree(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
        printTree(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }

    function inOrderT (r = root) {
        if (r !== null) {
            inOrderT(r.left) 
            console.log(r.value) 
            inOrderT(r.right)
        }
    }


    return {
        printTree, 
        inOrderT
    }
} 

const sorted = [1, 2, 3, 4, 5, 6, 7, 8] 

const mini = Tree(sorted) 
mini.printTree() 

mini.inOrderT()