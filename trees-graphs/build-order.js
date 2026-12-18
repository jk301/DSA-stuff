
function buildOrder (projects, depen) {
    // GRAPH
    const vertices = new Array()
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

    // add all projects item to vertex
    for (let p of projects) {
        addVertex(p)
    }

    // adding all the appr. edges 
    for (let e of depen) {
        addEdge(e[0], e[1])
    }


    // BUILD

    let result = [] 

    let pref = [...projects]

    function build (res = pref) {
        if (res.length === 0) return result

        // getting all nodes that are dependent
        const allDep = new Set()

        for (let p of res) {
            const allEdges = edges.get(p)

            // if edges exist then put nodes that are dependent on allDep
            if (allEdges.length !== 0) {
                for (let e of allEdges) {
                    allDep.add(e)
                }
            }
        } 

        // remove a project if it doesn't exist on the dependency list (ready to build)
        for (let i of res) {
            if (!allDep.has(i)) {
                // project is built
                result.push(i)
                // removed from project list
                pref = pref.filter(p => p !== i)
                // delete the node and its dependency, if it exists
                // (since its built and anything dependent on it is ready to build too) 
                edges.delete(i)
            }
        }

        // if there is nothing to remove (to build) then return error 
        // every project is dependent on another 
        if (pref.length >= projects.length) return Error('project deadlock')

        return (pref.length !== 0) ? build(pref) : result
    }


    return {
        addVertex, 
        addEdge, 
        printAll, 
        build
    }
}

const projects = ['a', 'b', 'c', 'd', 'e', 'f']
const dependencies = [['a', 'd'], ['f', 'b'], ['b', 'd'], ['f', 'a'], ['d', 'c']]

// Deadlock example 
// const projects = ['a', 'b'] 
// const dependencies = [['a', 'b'], ['b', 'a']]

const proj = buildOrder(projects, dependencies)

proj.printAll()

console.log(proj.build())