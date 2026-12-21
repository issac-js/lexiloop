/** Shared, deterministic reference matching. It checks form and coverage, not meaning. */
const irregular = {
  arise:'arose arisen', be:'am is are was were been being', bear:'bore borne born', become:'became',
  begin:'began begun beginning', bend:'bent', bind:'bound', bite:'bit bitten', bleed:'bled',
  blow:'blew blown', break:'broke broken', bring:'brought', build:'built', buy:'bought',
  catch:'caught', choose:'chose chosen', cling:'clung', come:'came', cost:'cost', cut:'cut cutting',
  deal:'dealt', dig:'dug digging', do:'does did done doing', draw:'drew drawn', drink:'drank drunk',
  drive:'drove driven', eat:'ate eaten', fall:'fell fallen', feed:'fed', feel:'felt', fight:'fought',
  find:'found', flee:'fled', fly:'flew flown', forbid:'forbade forbidden forbidding', forget:'forgot forgotten forgetting',
  forgive:'forgave forgiven', freeze:'froze frozen', get:'got gotten getting', give:'gave given',
  go:'goes went gone going', grow:'grew grown', hang:'hung hanged', have:'has had having',
  hear:'heard', hide:'hid hidden', hit:'hit hitting', hold:'held', hurt:'hurt',
  keep:'kept', know:'knew known', lay:'laid', lead:'led', leap:'leapt leaped', learn:'learnt learned',
  leave:'left', lend:'lent', let:'let letting', lie:'lay lain lied lying', light:'lit lighted', lose:'lost',
  make:'made', mean:'meant', meet:'met', pay:'paid', prove:'proved proven', put:'put putting',
  quit:'quit quitted quitting', read:'read', ride:'rode ridden', ring:'rang rung', rise:'rose risen',
  run:'ran running', say:'says said saying', see:'saw seen seeing', seek:'sought', sell:'sold', send:'sent',
  set:'set setting', shake:'shook shaken', shed:'shed shedding', shine:'shone shined', shoot:'shot',
  show:'showed shown', shut:'shut shutting', sing:'sang sung', sink:'sank sunk', sit:'sat sitting',
  sleep:'slept', slide:'slid', speak:'spoke spoken', speed:'sped speeded', spend:'spent',
  spin:'spun spinning', split:'split splitting', spread:'spread', spring:'sprang sprung',
  stand:'stood', steal:'stole stolen', stick:'stuck', sting:'stung', strike:'struck stricken',
  swear:'swore sworn', sweep:'swept', swim:'swam swum swimming', take:'took taken', teach:'taught',
  tear:'tore torn', tell:'told', think:'thought', throw:'threw thrown', tread:'trod trodden',
  undergo:'underwent undergone undergoing undergoes', understand:'understood', wake:'woke woken',
  wear:'wore worn', win:'won winning', withdraw:'withdrew withdrawn', write:'wrote written',
}
const plural = { child:'children', person:'people persons', man:'men', woman:'women', foot:'feet',
  tooth:'teeth', mouse:'mice', goose:'geese', corpus:'corpora corpuses', analysis:'analyses', criterion:'criteria' }
const doubles = new Set('admit beg brag chat chip clap commit control drag drop flag grab hug jug nod occur omit pat permit plan prefer refer regret rob rub scan scam skip slam slap slip spot star stem step stop submit tap trim trip whiz wrap'.split(' '))
const morphology = new Map()
const apostrophes = str => String(str ?? '').replace(/[’‘]/g, "'")
const norm = str => apostrophes(str).toLowerCase()
const tokenise = str => [...apostrophes(str).matchAll(/[a-z0-9]+(?:'[a-z0-9]+)*/gi)]
const head = new Set('a an the of in on at for to from over through with by up down out off into about as that and or is are was were be been being it i you they he she we me us them him her my our your his their its not'.split(' '))

function forms(word, pos = '') {
  const key = word + '/' + pos
  if (morphology.has(key)) return morphology.get(key)
  const result = new Set([word])
  if (/^[a-z]{2,}$/.test(word) && (!head.has(word) || word === 'be')) {
    const nounOnly = /^(?:noun|n\.?)$/i.test(pos)
    const verbOnly = /^(?:verb|v\.?)$/i.test(pos)
    const y = /[^aeiou]y$/.test(word)
    const s = y ? word.slice(0, -1) + 'ies' : word + (/(?:s|x|z|ch|sh|o)$/.test(word) ? 'es' : 's')
    if (!verbOnly && Object.hasOwn(plural, word)) {
      for (const form of plural[word].split(' ')) result.add(form)
      if (!nounOnly) result.add(s)
    } else if (word !== 'be') result.add(s)
    if (!nounOnly && !/^(?:adjective|adverb|preposition|pronoun|determiner)$/i.test(pos)) {
      const stem = doubles.has(word) ? word + word.at(-1) : word
      if (Object.hasOwn(irregular, word)) {
        for (const form of irregular[word].split(' ')) result.add(form)
      } else {
        result.add(y ? word.slice(0, -1) + 'ied' : stem + (word.endsWith('e') ? 'd' : 'ed'))
      }
      if (word.endsWith('ie')) result.add(word.slice(0, -2) + 'ying')
      else result.add((/[^eoy]e$/.test(stem) ? stem.slice(0, -1) : stem) + 'ing')
    }
  }
  if (morphology.size < 5000) morphology.set(key, result)
  return result
}
const allowedWord = (base, actual, pos) =>
  forms(base, pos).has(actual) || forms(base, pos).has(actual.replace(/'s$/, ''))
const anySlot = /^(?:sb|sth|someone|somebody|something|[a-z]+\s*\/\s*(?:sb|sth)|oneself|x|y|n)$/i
const possessive = /^(?:one|someone|somebody|sb)'s$/
const determiners = new Set('a an the this these that those his her its my your our their any some no every'.split(' '))
const poss = new Set('my your his her its our their'.split(' '))
const reflexive = new Set('myself yourself himself herself itself ourselves yourselves themselves'.split(' '))
const auxiliaries = new Set('am is are was were be been being'.split(' '))

// Explicit templates for common legacy headwords stored without their object slots.
const templates = new Map([
  ['keep posted','keep (someone) posted'],
  ['keep sb. posted','keep (someone) posted'],
  ['make responsible for','make (someone) responsible for'],
  ['trace sb.\'s whereabouts',"trace someone's whereabouts"],
  ['make up your mind',"make up one's mind"],
  ['pick up','pick (someone) up'],
  ['pick up the phone','pick up the phone'],
  ['turn off','turn (something) off'],
])

function patternUnits(pattern) {
  const p = norm(pattern).trim().replace(/\b(sb|sth)\./g, '$1')
    .replace(/\+\s*(?:clause|noun|gerund)\b/g,' (something)')
  if (!p || p.length > 250 || /\b(?:adj(?:ective)?|adverb|noun|verb|clause|subject|object|gerund)\b\s*(?:\+|$)|\+/.test(p)) return null
  const parts = p.match(/\([^()]+\)|[a-z0-9]+(?:'[a-z0-9]+)*(?:\s*\/\s*[a-z0-9]+(?:'[a-z0-9]+)*)*/g) || []
  if (parts.length > 25) return null
  let slots = 0
  return parts.map(part => {
    if (part.startsWith('(')) {
      const inner = part.slice(1,-1)
      if (possessive.test(inner)) return { kind:'poss', optional:true }
      if (determiners.has(inner)) return { kind:'determiner', optional:true }
      if (inner === 'oneself') return { kind:'reflexive' }
      if (inner === 'that') return { kind:'literal', options:['that'], optional:true }
      if (inner === 'clause') return { kind:'slot' }
      slots++
      return { kind:'slot', optional: slots > 4 || !anySlot.test(inner) || /^(?:chip|dumb|flag|pick|turn) .*\b(?:in|down|up|off)$/.test(p), alternatives:tokenise(inner).map(x=>x[0]) }
    }
    if (possessive.test(part)) return { kind:'poss' }
    if (part === 'oneself') return { kind:'reflexive' }
    if (anySlot.test(part)) { slots++; return { kind:'slot', optional: slots > 4 } }
    if (part === 'be') return { kind:'be' }
    const options = part.split(/\s*\/\s*/)
    if (options.every(x => determiners.has(x))) return { kind:'determiner' }
    return { kind:'literal', options }
  })
}

function find(units, sentence, pos = '', flexible = false) {
  if (!units?.some(u => ['literal','be'].includes(u.kind)) || sentence.length > 2000) return null
  const ts = tokenise(sentence)
  if (ts.length > 100) return null
  const words = ts.map(t => norm(t[0]))
  const cannotCross = (idx) => idx > 0 && /[.!?;\n:]/.test(sentence.slice(ts[idx - 1].index + ts[idx - 1][0].length, ts[idx].index))
  for (let start = 0; start < words.length; start++) {
    const seen = new Set()
    const walk = (i, j) => {
      if (i === units.length) return j > start ? j : null
      const key = i + ':' + j
      if (seen.has(key)) return null
      seen.add(key)
      const unit = units[i]
      const actual = words[j]
      if (unit.optional) {
        const skip = walk(i + 1, j)
        if (skip !== null) {
          // Include a realized determiner or possessive in the blank when it is present.
          if (!(unit.kind === 'determiner' && determiners.has(actual)) && !(unit.kind === 'poss' && poss.has(actual))) return skip
        }
      }
      if (!actual || (j > start && cannotCross(j))) return null
      if (unit.kind === 'slot') {
        for (let end = j + 1; end <= words.length && end <= j + 5; end++) {
          if (end > j + 1 && cannotCross(end - 1)) break
          const hit = walk(i + 1, end)
          if (hit !== null) return hit
        }
        return null
      }
      if (unit.kind === 'poss' && determiners.has(actual) && j + 1 < words.length &&
          !cannotCross(j + 1) && /(?:'s|s')$/.test(words[j + 1])) {
        const hit = walk(i + 1,j + 2)
        if (hit !== null) return hit
      }
      const matches = unit.kind === 'determiner' ? determiners.has(actual)
        : unit.kind === 'poss' ? poss.has(actual) || /(?:'s|s')$/.test(actual)
        : unit.kind === 'reflexive' ? reflexive.has(actual)
        : unit.kind === 'be' ? auxiliaries.has(actual)
        : unit.options.some(base => allowedWord(base, actual, units.length === 1 ? pos : ''))
      if (matches) {
        const hit = walk(i + 1, j + 1)
        if (hit !== null) return hit
      }
      // Allow one modifier before a final noun after a determiner, and "give final approval".
      if (flexible && i === units.length - 1 && i > 0 && j + 1 < words.length &&
          unit.kind === 'literal' && !cannotCross(j + 1) && !head.has(actual) &&
          (units[i - 1].kind === 'determiner' || units[i - 1].options?.some(w => w === 'give')) &&
          unit.options.some(base => allowedWord(base, words[j + 1], 'noun'))) return j + 2
      return null
    }
    const end = walk(0, start)
    if (end !== null) {
      const first = ts[start].index, last = ts[end - 1]
      return { start:first, end:last.index + last[0].length }
    }
  }
  return null
}

export function phraseSpan(pattern, sentence, {pos = '', flexible = true, separable = true} = {}) {
  const raw = String(sentence || '')
  const plain = norm(pattern).trim()
  const units = patternUnits(plain)
  const span = find(units, raw, pos, flexible)
  if (span || !separable || !templates.has(plain)) return span
  return find(patternUnits(templates.get(plain)), raw, pos, flexible)
}

/** Compare genuine lexical components of a legacy target with the proposed pattern. */
export function patternIncludesTarget(term, pattern, pos = '') {
  if (phraseSpan(term, pattern, {pos})) return true
  const before = patternUnits(templates.get(norm(term)) || term)
  const after = patternUnits(pattern)
  if (!before || !after) return false
  const target = before.filter(u => u.kind === 'literal')
  const present = after.filter(u => u.kind === 'literal')
  if (!target.length) return false
  for (let start = 0; start + target.length <= present.length; start++) {
    if (target.every((u, i) => u.options.some(base =>
        present[start + i].options.some(word => allowedWord(base, word, target.length === 1 ? pos : ''))))) return true
  }
  return false
}
