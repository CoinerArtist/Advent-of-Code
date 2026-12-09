import { input, output, log } from "utility"

// --- Part 1 --- //

const inp = input.split("\n").map(x =>{
    let m = x.match(/(\w+) is at (\d+),(\d+)/)
    if(m){
        return ["at", m[1], m[2], m[3]]
    }

    m = x.match(/(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/)
    if(m){
        return ["relative", m[1], m[2], m[3], m[4]]
    }

    m = x.match(/(\w+) is between (\w+) and (\w+)/)!
    return ["between", m[1], m[2], m[3]]
})

{
    const instructions = new Map(inp.map(x => [x[1], x]))
    const positions = new Map<string, [number, number]>()
    
    function getPos(location: string): [number, number] {
        return positions.getOrInsertComputed(location, (location) => {
            const [instr, ...args] = instructions.get(location)!
    
            if(instr === "relative"){
                const [x, y] = getPos(args[3])
                return [x+parseInt(args[1]), y+parseInt(args[2])]
            }
            
            if(instr === "between"){
                const [x1, y1] = getPos(args[1])
                const [x2, y2] = getPos(args[2])
                return [(x1+x2)/2, (y1+y2)/2]
            }
                   
            return [parseInt(args[1]), parseInt(args[2])]
        })
    }
    
    output(getPos("SHOVEL").join(","))
}

// --- Part 2 --- //

// type Instruction = ["relative", Location, Location, [number, number]] | ["between", Location, Location, Location]

// class Location{
//     name: string
//     pos: [number, number] | null = null
//     instructions: Instruction[] = []
//     mergedInto: Location | null = null

//     constructor(name: string){
//         this.name = name
//     }

//     known(){
//         return this.pos === null ? 0 : 1
//     }

//     merge(other: Location){
//         this.mergedInto = other
//         for(const instr of this.instructions){
//             for(let i=1; i<instr.length; i++){
//                 if(instr[i] === this) instr[i] = other
//             }
//         }
//         other.instructions.push(...this.instructions)
//     }
// }

// const locations = new Map<string, Location>()
// const toCheck = [] as Location[]

// function setPos(location: Location, pos: [number, number]){
//     location.pos = pos
//     toCheck.push(location)
// }

// for(const instruct of inp){
//     const [instr, ...args] = instruct
//     if(instr === "relative"){
//         const a = locations.getOrInsert(args[0], new Location(args[0]))
//         const b = locations.getOrInsert(args[3], new Location(args[3]))
//         const ins = ["relative", a, b, [parseInt(args[1]), parseInt(args[2])]] as Instruction
//         a.instructions.push(ins)
//         b.instructions.push(ins)
//     } else if(instr === "between"){
//         const a = locations.getOrInsert(args[0], new Location(args[0]))
//         const b = locations.getOrInsert(args[1], new Location(args[1]))
//         const c = locations.getOrInsert(args[2], new Location(args[2]))
//         const ins = ["between", a, b, c] as Instruction
//         a.instructions.push(ins)
//         b.instructions.push(ins)
//         c.instructions.push(ins)
//     } else {
//         const a = locations.getOrInsert(args[0], new Location(args[0]))
//         setPos(a, [parseInt(args[1]), parseInt(args[2])])
//     }
// }


// const queue = [...locations.values()]
// while(queue.length > 0){
//     const location = queue.shift()!

//     const instruct = location.instructions.filter(x => x[0] === "between")
//     for(let a=0; a<instruct.length-1; a++){
//         for(let i=1; i<3; i++){
//             const loc1 = instruct[a][i]
//             for(let j=i+1; j<4; j++){
//                 const loc2 = instruct[a][j]
//                 for(let b=a+1; b<instruct.length; b++){
//                     if(instruct[b].includes(loc1) && instruct[b].includes(loc2)){
//                         const [_, ...instr1] = instruct[a]
//                         const [__, ...instr2] = instruct[b]
//                         const loc3 = instr1.find(x => x !== loc1 && x !== loc2)!
//                         const loc4 = instr2.find(x => x !== loc1 && x !== loc2)!
//                         if(loc3 !== loc4){
//                             loc3.merge(loc4)
//                             queue.push(loc4)
//                         }
//                     }
//                 }
//             }
//         }
//     }
// }

// for(const location of locations.values()){
//     const instruct = location.instructions.filter(x => x[0] === "relative")
//     const instruct2 = location.instructions.filter(x => x[0] === "between")

//     for(const aaa of instruct){
//         for(const bbb of instruct2){
//             if(bbb.includes(aaa[1]) && bbb.includes(aaa[2])){
//                 console.log("jdjkshgd")
//             }
//         }
//     }
// }

// while(toCheck.length > 0){
//     const current = toCheck.shift()!

//     for(const instruct of current.instructions){
//         if(instruct[0] === "relative"){
//             const [_, a, b, [dx, dy]] = instruct
//             if(a.known() + b.known() === 1){
//                 if(b.pos){
//                     const [x, y] = b.pos
//                     setPos(a, [x+dx, y+dy])
//                 } else if(a.pos) {
//                     const [x, y] = a.pos
//                     setPos(b, [x-dx, y-dy])
//                 }
//             }
//         } else {
//             const [_, a, b, c] = instruct
//             if(a.known() + b.known() + c.known() === 2){
//                 if(b.pos && c.pos){
//                     const [x1, y1] = b.pos
//                     const [x2, y2] = c.pos
//                     setPos(a, [(x1+x2)/2, (y1+y2)/2])
//                 } else if(a.pos){
//                     let [known, unknown] = b.pos ? [b, c] : [c, b]
//                     const [x1, y1] = a.pos
//                     const [x2, y2] = known.pos!
//                     setPos(unknown, [x1*2 - x2, y1*2 - y2])
//                 }
//             }
//         }
//     }
// }

// // console.log(locations.values().reduce((acc, x) => acc + (1 - x.known()), 0))
// // console.log(locations.get("X"))

// function aaaa(instr: Instruction){
//     if(instr[0] === "between"){
//         return `between ${instr[1].name} ${instr[2].name} ${instr[3].name}`
//     } else {
//         return `relative ${instr[1].name} ${instr[2].name} ${instr[3]}`
//     }
// }

// function bbbb(instr: Instruction){
//     if(instr[0] === "between"){
//         return `${instr[1].pos} ${instr[2].pos} ${instr[3].pos}`
//     } else {
//         return `${instr[1].pos} ${instr[2].pos}`
//     }
// }

// for(const x of locations.values()){
//     if(x.pos === null && x.mergedInto === null){
//         log(x.name)
//         for(const instruct of x.instructions){
//             log(`${aaaa(instruct)} | ${bbbb(instruct)}`)
//         }
//     }
// }