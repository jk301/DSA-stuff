import { linkedList } from "./L_L.js";

const LL = linkedList()

LL.append(4)
LL.append(4)
LL.append(4)
LL.append(6)
LL.append(8)
LL.append(35)

console.log(LL.toString())
LL.removeAt(4)
console.log(LL.toString())
console.log(LL.removeDup())
console.log(LL.toString())