import { Grid, input, output, directionsCardinal, log } from "utility"

/*
 2
3+1
 0
*/

// --- Part 1 --- //

const traces = [".", "#", "|", "-", "F", "7", "L", "J"]
const actualTraces = ["|", "-", "F", "7", "L", "J"]
const betterTraces = ["◦", "█", "│", "─", "┌", "┐", "└", "┘"]
const cost = [0, 0, 2, 3, 5, 7, 11, 13]

const connections = [[false, false, false, false], [true, false, true, false], [false, true, false, true], [true, true, false, false], 
                     [true, false, false, true], [false, true, true, false], [false, false, true, true]]

const connectionsMap = new Map(connections.map((x, i) => [traces[i+1], x]))
const betterTracesMap = new Map(traces.map((x, i) => [x, betterTraces[i]]))
const costMap = new Map(traces.map((x, i) => [x, cost[i]]))

const grid = Grid.fromString(input, v => v)

function getPossible(y: number, x: number){
    const possibility = [null, null, null, null] as (boolean | null)[]
    for(const [i, [dy, dx]] of directionsCardinal.entries()){
        const cell = grid.get(y+dy, x+dx, "#")
        if(cell !== "."){
            const connect = connectionsMap.get(cell)!
            possibility[i] = connect[(i+2) % 4]
        }
    }

    return actualTraces.filter(a => {
        const connect = connectionsMap.get(a)!
        return possibility.every((b, i) => b === null || b === connect[i])
    })
}

function tryPlace(y: number, x: number){
    if(grid.get(y, x, "#")! === "."){
        const possible = getPossible(y, x)
        if(possible.length === 1){
            grid.set(y, x, possible[0])
            return true
        }
    }
    return false
}

const queue = [] as [number, number][]
for(const [_, y, x] of grid.iterate()){
    if(tryPlace(y, x)){
        for(const [dy, dx] of directionsCardinal){
            queue.push([y+dy, x+dx])
        }
    }
}

while(queue.length > 0){
    const [y, x] = queue.shift()!
    if(tryPlace(y, x)){
        for(const [dy, dx] of directionsCardinal){
            queue.push([y+dy, x+dx])
        }
    }
}

output(grid.count((v, y, x) => costMap.get(v)! * (1 + y + x*1000)))

// --- Part 2 --- //

// const changeableGrid = Grid.fromFunction(grid.height, grid.width, (y, x) => grid.get(y, x) === ".")

// const emptySectionsGrid = Grid.fromValue(grid.height, grid.width, -1)
// const emptySections = [] as [number, number][][] 

// for(const [v, y, x] of grid.iterate()){
//     if(v === "." && emptySectionsGrid.get(y, x) === -1){
//         const queue = [[y, x]] as [number, number][]
//         const sectionId = emptySections.length
//         const section = [] as [number, number][]
//         while(queue.length > 0){
//             const current = queue.shift()!
//             if(grid.get(...current) === "." && emptySectionsGrid.get(...current) === -1){
//                 emptySectionsGrid.set(...current, sectionId)
//                 section.push(current)
//                 for(const [dy, dx] of directionsCardinal){
//                     queue.push([current[0]+dy, current[1]+dx])
//                 }
//             }
//         }
//         emptySections.push(section)
//     }
// }

// log(emptySectionsGrid.toString(v => v === -1 ? "◦" : (v%36).toString(36)), "section")

// function tryFill(section: [number, number][], i: number){
//     if(i >= section.length) return true

//     const [y, x] = section[i]
//     const possible = getPossible(y, x)
//     for(const possibility of possible){
//         grid.set(y, x, possibility)
//         if(tryFill(section, i+1)) return true
//     }
//     grid.set(y, x, ".")
//     return false
// }

// for(const section of emptySections){
//     tryFill(section, 0)
// }

// log(grid.toString(v => betterTracesMap.get(v)!), "grid")

// const connectionsDirectionMap = new Map(connections.map((x, i) => [traces[i+1], x.map((y, j) => y ? directionsCardinal[j] : null).filter(y => y !== null)]))

// const loopsGrid = Grid.fromValue(grid.height, grid.width, -1)
// const loops = [] as [number, number][][]

// for(let [v, y, x] of grid.iterate()){
//     if(v !== "#" && loopsGrid.get(y, x) === -1){
//         const loop = [] as [number, number][]
//         const loopId = loops.length
//         let lastDir = [0, 0]
//         while(loopsGrid.get(y, x) === -1){
//             loopsGrid.set(y, x, loopId)
//             loop.push([y, x])
//             const [dy, dx] = connectionsDirectionMap.get(grid.get(y, x)!)!.find(a => a[0] !== -lastDir[0] || a[1] !== -lastDir[1])!
//             lastDir = [dy, dx]
//             y += dy
//             x += dx
//         }
//         loops.push(loop)
//     }
// }

// loops.sort((a, b) => a.length - b.length)

// const loopIdMap = new Map<number, number>()
// function getLoopId(loopId: number): number {
//     if(loopIdMap.has(loopId)){
//         const id = getLoopId(loopIdMap.get(loopId)!)
//         loopIdMap.set(loopId, id)
//         return id
//     }
//     return loopId
// }

// for(let loopId=0; loopId<loops.length-1; loopId++){
//     const loop = loops[loopId]
//     for(let i=0; i<loop.length; i++){
//         const [y1, x1] = loop[i]
//         const [y2, x2] = loop[(i+1) % loop.length]
//         if(changeableGrid.get(y1, x1) && changeableGrid.get(y2, x2)){
//             const [dy, dx] = [y2-y1, x2-x1]
//             for(const [ddy, ddx] of [[dx, dy], [-dx, -dy]]){
//                 if(changeableGrid.get(y1+ddy, x1+ddx) && changeableGrid.get(y2+ddy, x2+ddx)){

//                 }
//             }
//         }
//     }
// }