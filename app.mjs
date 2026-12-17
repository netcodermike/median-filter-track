import { readFileSync } from 'node:fs'

function analyze({values,window}) {
 if(!Array.isArray(values)||!values.length||!values.every(Number.isFinite)||!Number.isSafeInteger(window)||window<1||window%2!==1||window>10001)throw Error('Supply finite samples and an odd positive window up to 10001')
 const half=(window-1)/2
 const filtered=values.map((_,i)=>{const part=values.slice(Math.max(0,i-half),i+half+1).sort((a,b)=>a-b);const middle=Math.floor(part.length/2);return part.length%2?part[middle]:part[middle-1]/2+part[middle]/2})
 let peakChangeIndex = null, maximum = 0
 values.forEach((value, i) => {
   const delta = Math.abs(value - filtered[i])
   if (delta > maximum) {
     maximum = delta
     peakChangeIndex = i
   }
 })
 return {peakChangeIndex,filtered,changedIndices:values.flatMap((value,i)=>value===filtered[i]?[]:[i])}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
