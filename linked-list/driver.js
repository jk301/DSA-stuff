import { linkedList } from "./L_L.js";

const LL = linkedList()

LL.append(3)
LL.append(5)
LL.append(8)
LL.append(5)
LL.append(10)
LL.append(2)
LL.append(1)

// console.log(LL.toString())
// LL.removeDup()
console.log(LL.toString())

// console.log(LL.kthToLast(2))

// LL.partitionAt(5)

LL.sumLists()