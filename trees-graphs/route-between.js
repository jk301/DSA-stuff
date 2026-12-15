// Assuming the graph is acyclic 

function Graph () {
    const vertices = [] 
    const edges = new Map() 

    function addVertex (v) {
        if (!vertices.includes(v)) {
            vertices.push(v)
            edges.set(v, [])
        } else {
            return -1
        }
        return 0
    }

    function addEdge (a, b) {
        if (!edges.get(a)) return -1 

        const vAdj = edges.get(a)
        
        // Check if it already exists
        for (let edge of vAdj) {
            if (edge === b) return -1
        }

        edges.set(a, [...vAdj, b])
        return
    }

    function printAll () {
        if (vertices.length === 0) return console.log('No vertices available') 

        for (let v of vertices) {
            const allEdges = edges.get(v)
            console.log(`${v} -> ${allEdges ? allEdges : null} `)
        }

        return 
    }

    function isReachable (v1, v2) {
        // Using BFS 
        // we need a queue to store each adjacent vertex
        const Q = [] 
        
        // Existance check
        if (edges.get(v1)) {
            Q.push(v1)
        }

        while (Q.length !== 0) {
            // dequeued from queue
            const curr = Q.shift() 
            // Get all the adjacent vertices
            const E = edges.get(curr)

            // If it was in the array then return true 
            // This could also be done inside the for loop below
            if (curr === v2) return true
            for (let v of E) {
                Q.push(v)
            }
        }

        return false
    }

    return {
        addVertex, 
        addEdge, 
        printAll, 
        isReachable, 
    }
}

const G = Graph() 

G.addVertex('A') 
G.addVertex('B') 
G.addVertex('C') 
G.addVertex('D') 
G.addVertex('E') 
G.addVertex('F')
G.addVertex('G')

G.addEdge('A', 'B')
G.addEdge('A', 'D')
G.addEdge('A', 'E')

G.addEdge('B', 'C') 

G.addEdge('C', 'D')

G.addEdge('E', 'F')

G.addEdge('G', 'F')
G.addEdge('G', 'D')

// G.printAll()
console.log(G.isReachable('F', 'D'))
