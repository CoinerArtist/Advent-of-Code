import { input, output } from "utility"

// --- Part 1 --- //

const [a, b, c] = input.split("\n")

const seed = a.split(": ")[1]
let passStart = parseInt(b.split(": ")[1])
const passLength = parseInt(c.split(": ")[1])

function extend(s: string, n: number){
    return s + s.substring(n-1, n+n-1).split("").reverse().join("")
}

let s = seed
for(let i=1; s.length<passStart+passLength; i++){
    s = extend(s, i)
}

output(s.substring(passStart-1, passStart+passLength-1))

// --- Part 2 --- //

function extrapolate(i: number){
    if(i < seed.length) return seed[i]

    // i = seed.length + n*(n+1)/2
    // n*n + n - (i - seed.length)*2 = 0
    const c = -(i - seed.length)*2
    const delta = 1 - 4*c
    const n = Math.floor((-1+Math.sqrt(delta)) / 2)
    const offset = i - (n*(n+1)/2 + seed.length)
    
    return extrapolate(n + n-offset)
}

passStart += 100000000000000

let pass = ""
for(let i=0; i<passLength; i++){
    pass += extrapolate(passStart-1 + i)
}

output(pass)