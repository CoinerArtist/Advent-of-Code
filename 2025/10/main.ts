import { input, output } from "utility"

// --- Part 1 --- //

type Machine = {
    lights: number[]
    buttons: number[][]
    joltage: number[]
}

const machines: Machine[] = []

for(const inp of input.split("\n").map(x => x.split(" "))){

    const buttons: number[][] = []
    for(const b of inp.slice(1, -1)){
        buttons.push(b.slice(1, -1).split(",").map(x => parseInt(x)))
    }

    machines.push({
        lights: [...inp[0].slice(1, -1)].map(x => x === "#" ? 1 : 0),
        buttons,
        joltage: inp.at(-1)!.slice(1, -1).split(",").map(x => parseInt(x))
    })

}

function isCorrectLight(light: number[], buttonLight: number[]){
    return light.every((x, i) => x === (buttonLight[i] % 2))
}

function getFewestPressLight(lights: number[], buttons: number[][], buttonLight: number[], pressed=0, i=0, currentMin=Infinity): number {    
    if(isCorrectLight(lights, buttonLight)){
        return pressed
    }

    if(pressed >= currentMin-1 || i === buttons.length){
        return currentMin
    }

    const nextMin = getFewestPressLight(lights, buttons, buttonLight, pressed, i+1, currentMin)

    const button = buttons[i]
    for(const l of button) buttonLight[l]++
    const finalMin = getFewestPressLight(lights, buttons, buttonLight, pressed+1, i+1, nextMin)
    for(const l of button) buttonLight[l]--

    return finalMin
}

{
    let count = 0
    for(const {lights, buttons} of machines){
        const buttonLight = new Array(lights.length).fill(0)
        count += getFewestPressLight(lights, buttons, buttonLight)
    }
    
    output(count)
}

// --- Part 2 --- //

// class Equation{
//     c: number
//     variables = new Map<number, number>()

//     constructor(c: number, variables: number[]){
//         this.c = c

//         for(const v of variables){
//             this.variables.set(v, 1)
//         }
//     }

//     changeVar(target: number, value: number){
//         if(!this.variables.has(target)) this.variables.set(target, 0)

//         const newVal = this.variables.get(target)! + value
//         if(newVal === 0){
//             this.variables.delete(target)
//         } else {
//             this.variables.set(target, newVal)
//         }
//     }

//     replace(target: number, c: number, vars: Map<number, number>){
//         if(this.variables.has(target)){
//             const v = this.variables.get(target)!
//             this.variables.delete(target)

//             this.c += v*c
//             for(const [k,val] of vars.entries()){
//                 this.changeVar(k, v*val)
//             }
//         }
//     }


// }



// for(const { buttons, joltage } of machines){

//     const vars = buttons.map((_, i) => i)
//     let equations: Equation[] = []

//     const resultEquation = new Equation(NaN, vars)

//     for(let i=0; i<joltage.length; i++){
//         equations.push(new Equation(joltage[i], vars.filter(x => buttons[x].includes(i))))
//     }

//     for(const eq of equations){
//         if(eq.variables.size <= 2){
//             equations = equations.filter(x => x !== eq)
            
//             const [[x, i], aaa] = eq.variables.entries()
//             const map = new Map<number, number>()

//             if(aaa !== undefined){
//                 const [y, j] = aaa
//                 map.set(y, j/i)
//             } else {
//                 console.log(`${x} -> ${i}`)
//             }

//             equations.forEach(e => e.replace(x, eq.c/i, map))

//             resultEquation.replace(x, eq.c/i, map)
//         }
//     }

//     console.log(equations)
//     console.log(resultEquation)
//     console.log("-----")


// }