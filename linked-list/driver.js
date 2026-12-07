import { linkedList } from "./L_L.js";

const LL = linkedList()

LL.append(4)
LL.append(4)
LL.append(4)
LL.append(6)
LL.append(8)
LL.append(35)
LL.append(35)
LL.append(36)
LL.append(37)
LL.append(67)

console.log(LL.toString())
LL.removeDup()
console.log(LL.toString())

console.log(LL.kthToLast(2))