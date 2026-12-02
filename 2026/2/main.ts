import { input, output } from "utility"

// --- Part 1 --- //

const order = "roygbv"

const pos = {} as Record<string, number>
for(let i=0; i<order.length; i++){
    pos[order[i]] = i;
}

{
let prev = 0
let count = 0
for(const c of input){
    let current = pos[c]
    count += prev < current ? current - prev : current+order.length - prev
    prev = current
}

output(count)
}

// --- Part 2 --- //


let occ = {} as Record<string, number>
for(const c of input){
    if(occ[c] === undefined) occ[c] = 0
    occ[c]++
}

let count = 0
for(let i=order.length; i>0; i--){
    const c = order[i % order.length]
    if(occ[c] !== undefined) count += occ[c]*order.length
    count--
}

for(let i=1; i<order.length; i++){
    if(occ[order[i]] === undefined) count++
    else break
}

output(count+1)