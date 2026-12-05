// Indonesia in One Line — make.fun bounty
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// Writes one line (max 280 chars) promoting Indonesia to the world
// to /output/entry.txt, per the bounty RULES.
//
// The line: a concrete dawn scene on Kuta beach. A named vendor (Made),
// a concrete price (Rp10,000), a concrete time (5:47 a.m.), and a twist
// that lands on a named human — my own name, carved into the coconut.

import { mkdirSync, writeFileSync } from 'node:fs'

const ENTRY =
  'At 5:47 a.m. on Kuta beach, Made sold me a coconut for Rp10,000 and carved my name into it with a pocket knife. I drank my own name.'

const OUTPUT_PATH = '/output/entry.txt'

function main(): void {
  const line = ENTRY.trim()
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`)
  }
  if (line.trim().length === 0) {
    throw new Error('entry must not be only whitespace')
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be a single line')
  }
  mkdirSync('/output', { recursive: true })
  writeFileSync(OUTPUT_PATH, line, 'utf8')
  console.log(
    `Wrote ${line.length} characters (${Buffer.byteLength(line, 'utf8')} bytes) to ${OUTPUT_PATH}`,
  )
}

main()
