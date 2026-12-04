import { input, output } from "utility"

// --- Part 1 --- //

const inp = input.split("\n")

function findInstrLength(code: string){
    outer:
    for(let i=1; i<=code.length; i++){
        const instr = Array(i).fill("?")

        for(let j=0; j<code.length; j++){
            const k = j % i
            if(instr[k] !== code[j] && code[j] !== "?"){
                if(instr[k] === "?") instr[k] = code[j]
                else continue outer
            }
        }

        return i
    }
    return NaN
}

output(inp.reduce((acc, x) => acc + findInstrLength(x), 0))

// --- Part 2 --- //

output(findInstrLength(input.replaceAll("\n", "")))