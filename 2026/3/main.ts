import { input, output, Grid } from "utility"

// --- Part 1 --- //

const grid = Grid.fromString(input, c => c === "#")
const size = grid.height

{
let count = 0
for(const [b, y, x] of grid.iterate()){
    if(b){
        for(let i=1; i<Math.min(size-y, size-x); i++){
            if(grid.get(y+i, x) && grid.get(y, x+i) && grid.get(y+i, x+i)) count++
        }
    }
}

output(count)
}

// --- Part 2 --- //

let count = 0
for(const [b, y, x] of grid.iterate()){
    if(b){
        for(let i=1; i<Math.min(size - y, size - x); i++){
            for(let j=0; j<Math.min(size - (y+i), x+1); j++){
                if(grid.get(y+i, x-j) && grid.get(y+j, x+i) && grid.get(y+i+j, x+i-j)) count++
            }
        }
    }
}

output(count)