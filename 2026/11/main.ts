import { input, output } from "utility"

// --- Part 1 --- //

type Line = [[string, number], [string, number] | null]

const inp = input.split("\n").map((x): Line => {
    const instr = [".", NaN] as [string, number]

    let m = x.match(/acc = acc \+ (-?\d+)/)
    if(m !== null){
        instr[0] = "+"
        instr[1] = parseInt(m[1])
    } else {
        m = x.match(/acc = (-?\d+) \- acc/)!
        instr[0] = "-"
        instr[1] = parseInt(m[1])
    }

    m = x.match(/if acc ([<>]) (-?\d+)/)
    if(m){
        return [instr, [m[1], parseInt(m[2])]]
    } else {
        return [instr, null]
    }
})

let acc = 2026

function runCond(acc: number, cond: [string, number]){
    return cond[0] === "<" ? acc < cond[1] : acc > cond[1]
}

function runLine([instr, cond]: Line){
    if(cond === null || runCond(acc, cond)){
        acc = instr[1] + (instr[0] === "+" ? acc : -acc)
    }
}

for(const line of inp){
    runLine(line)
}

output(acc)

// --- Part 2 --- //

// // acc1 = acc0 + x <=> acc0 = acc1 - x
// // acc1 = x - acc0 <=> acc0 = x - acc1

// function runInstrInverse(acc: number, instr: [string, number]){
//     return (instr[0] === "+" ? acc - instr[1] : instr[1] - acc)
// }

// function runLineInverse(acc: number, [instr, cond]: Line){
//     const accInverse = runInstrInverse(acc, instr)

//     if(cond === null) return [accInverse]
    
//     const a = runCond(acc, cond)
//     const b = runCond(accInverse, cond)

//     if(!a && b) return [acc, accInverse]
//     if(b) return [accInverse]
//     if(!a) return [acc]
//     return []
// }

// let possible = new Set([2026])
// for(const line of inp.reverse()){
//     const next = new Set<number>()
//     for(const acc of possible.values()){
//         runLineInverse(acc, line).forEach(x => next.add(x))
//     }
//     possible = next
// }

// output(possible.size)