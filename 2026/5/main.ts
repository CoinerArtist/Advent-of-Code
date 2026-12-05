import { input, output } from "utility"

// --- Part 1 --- //

const buttons = input.split(" ").map(v => {
    if(v === "[oct]"){
        return (x: number) => {
            return parseInt(x.toString(8))
        }
    }

    if(v === "[bksp]"){
        return (x: number) => {
            return Math.floor(x / 10)
        }
    }

    let m = v.match(/\[(\d)\]/)
    if(m){
        const a = parseInt(m[1])
        return (x: number) => {
            return x*10 + a
        }
    }

    m = v.match(/\[\*(\d)\]/)
    if(m){
        const a = parseInt(m[1])
        return (x: number) => {
            return x*a
        }
    }

    m = v.match(/\[\/(\d)\]/)
    if(m){
        const a = parseInt(m[1])
        return (x: number) => {
            return Math.floor(x/a)
        }
    }

    m = v.match(/\[(\d)->(\d)\]/)
    if(m){
        const a = m[1]
        const b = m[2]
        return (x: number) => {
            return parseInt(x.toString().replaceAll(a, b))
        }
    }

    return (x: number) => NaN
})


const seen = new Set([0]) as Set<number>
const queue = [[0, 0]] as [number, number][]

while(queue[0][1] < 3){
    const [x, depth] = queue.shift()!
    
    for(const b of buttons){
        const y = b(x)
        if(!seen.has(y)){
            seen.add(y)
            queue.push([y, depth+1])
        }
    }
}

output(seen.values().reduce((acc, x) => acc+x))

// --- Part 2 --- //

while(queue.length > 0){
    const [x, depth] = queue.shift()!
    
    for(const b of buttons){
        const y = b(x)
        if(y < 10_000 && !seen.has(y)){
            seen.add(y)
            queue.push([y, depth+1])
        }
    }
}

output(seen.values().reduce((acc, x) => acc+x))