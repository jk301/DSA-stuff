
function animalShelter () {
    const shelter = []

    function dequeueAny () {
        const res = shelter.shift() 
        return res ? res.name : null
    }

    // Dogs
    function enqueueDog (dog) {
        shelter.push({ name: dog, type: 'dog' })
    }

    function dequeueDog () {
        // temp stack
        const temp = [] 

        let isDog = null
        while (true) {
            isDog = shelter.shift()
            if (isDog.type !== 'dog') {
                temp.push(isDog)
            } else {
                break
            }
        }

        while (temp.length !== 0) {
            shelter.push(temp.pop())
        }

        return isDog ? isDog.name : null
    }

    // Cats
    function enqueueCat (cat) {
        shelter.push({ name: cat, type: 'cat' })
    }


    function dequeueCat () {
        // temp stack
        const temp = [] 

        let isCat = null
        while (true) {
            isCat = shelter.shift()
            if (isCat.type !== 'cat') {
                temp.push(isCat)
            } else {
                break
            }
        }

        while (temp.length !== 0) {
            shelter.push(temp.pop())
        }

        return isCat ? isCat.name : null
    }

    return {
        dequeueAny, 
        enqueueDog, 
        dequeueDog, 
        enqueueCat, 
        dequeueCat
    }
}


const shelter = animalShelter()

shelter.enqueueCat('Lalu') 
shelter.enqueueCat('Mauja')

shelter.enqueueDog('Roger')
shelter.enqueueDog('Bob')

// console.log(shelter.dequeueAny())
console.log(shelter.dequeueDog())
