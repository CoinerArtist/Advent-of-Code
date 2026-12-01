import { input, output } from "utility"

// --- Part 1 --- //

const inp = input.split("\n").map(x => parseInt(x))

const count = {} as Record<string, number>
for(const x of inp){
    if(count[x] === undefined) count[x] = 0
    count[x]++
}

const order = Object.keys(count).sort((a, b) => count[b] - count[a]).map(x => parseInt(x))

output(order[0] * order[1] * order[2])

// --- Part 2 --- //

output(order.at(-1)! * order.at(-2)! * order.at(-3)!)