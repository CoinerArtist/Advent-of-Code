import { directionsCardinal, Grid, input, output } from "utility"

// --- Part 1 --- //

const inp = input.split("\n\n")

let product = 1
for(const region of inp){
    const grid = Grid.fromString(region, x => x)
    const seenGrid = Grid.fromValue(grid.height, grid.width, false)

    let count = 0
    for(const [v, y, x] of grid.iterate()){
        if(v === "@"){
            const queue = [[y, x, 0]] as [number, number, number][]
            while(queue.length > 0){
                const [y, x, depth] = queue.shift()!
                const c = grid.get(y, x, "#")
                if(c === "S"){
                    count += depth
                    break
                } else if(c !== "#" && !seenGrid.get(y, x)){
                    seenGrid.set(y, x, true)
                    for(const [dy, dx] of directionsCardinal){
                        queue.push([y+dy, x+dx, depth+1])
                    }
                }
            }
        }
    }

    product *= count
}

output(product)

// --- Part 2 --- //










