import { input, output } from "utility"

// --- Part 1 --- //

const inp = input.split("\n").map(x => x.split("-")).map(([x, y]) => [x, y.split(",")] as [string, string[]])

const graph = {} as Record<string, string[]>

for(const [a, l] of inp){
    if(graph[a] === undefined) graph[a] = []
    for(const b of l){
        if(graph[b] === undefined) graph[b] = []
        graph[a].push(b)
        graph[b].push(a)
    }
}

const nodes = Object.keys(graph)
const size = Math.sqrt(nodes.length)
const corners = nodes.filter(x => graph[x].length === 2)

function calcDistance(start: string){
    const dist = {[start]: 0}

    const queue = [start]
    while(queue.length > 0){
        const a = queue.shift()!
        for(const b of graph[a]){
            if(dist[b] === undefined){
                dist[b] = dist[a] + 1
                queue.push(b)
            }
        }
    }

    return dist
}

const distA = calcDistance(corners[0])
const distB = calcDistance(corners.find(x => distA[x] === size-1)!)

function calcPosition(node: string){
    const y = (distA[node]+distB[node] - (size-1)) / 2
    const x = distA[node] - y
    return [x, y] as [number, number]
}

output(nodes.find(node => {
    const [x, y] = calcPosition(node)
    return x === (size-1)/2 && y === (size-1)/2
}))

// --- Part 2 --- //

const pos1 = [47, 30]
const pos2 = [29, 59]
const relativePos = [pos2[0] - pos1[0], pos2[1] - pos1[1]]

const localPos1 = calcPosition("1")
const localPos2 = calcPosition("2")
const localRelativePos = [localPos2[0] - localPos1[0], localPos2[1] - localPos1[1]] as [number, number]

function compare(a: number, b: number){
    return Math.abs(a) == Math.abs(b) ? Math.sign(a*b) : 0
}

const mat = [
    compare(relativePos[0], localRelativePos[0]), compare(relativePos[0], localRelativePos[1]),
    compare(relativePos[1], localRelativePos[0]), compare(relativePos[1], localRelativePos[1])
]

function transform(pos: [number, number]){
    return [pos[0] * mat[0] + pos[1] * mat[1], pos[0] * mat[2] + pos[1] * mat[3]]
}

const localPos3 = calcPosition("2026")
const relativePos2 = transform([localPos3[0] - localPos1[0], localPos3[1] - localPos1[1]])

output(`${pos1[0]+relativePos2[0]},${pos1[1]+relativePos2[1]}`)