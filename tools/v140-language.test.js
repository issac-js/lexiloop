const assert = require('node:assert/strict')
const test = require('node:test')

const data = (term, pattern, en, pos = 'verb') => ({
  normalized:term, lemma:term,
  payload:{lemma:term, pos:[pos], senses:[{pos,def_zh:'测试'}], collocations:[
    {pattern, type:'fixed phrase', zh:'测试', examples:[{en,zh:'测试句'}]}
  ]}
})
test('the 20 original irregular-verb failure pairs are safe from generation through cloze', async () => {
  const {validateEntry} = await import('../lexiloop/js/enrich.js')
  const {clozeOf, learningWord} = await import('../lexiloop/js/content-quality.js')
  const pairs = [
    ['begin','began','beginned','the search'], ['break','broke','breaked','the window'],
    ['bring','brought','bringed','the documents'],['build','built','builded','a fence'],
    ['buy','bought','buyed','a ticket'],['find','found','finded','the keys'],
    ['give','gave','gived','a statement'],['hear','heard','heared','a noise'],
    ['hold','held','holded','a meeting'],['keep','kept','keeped','a record'],
    ['leave','left','leaved','the building'],['lose','lost','losed','the key'],
    ['make','made','maked','a payment'],['pay','paid','payed','the fee'],
    ['see','saw','seed','the accident'],['send','sent','sended','the report'],
    ['speak','spoke','speaked','to the driver'],['take','took','taked','a statement'],
    ['tell','told','telled','the truth'],['write','wrote','writed','a report'],
  ]
  for (const [term,correct,incorrect,object] of pairs) {
    const make = form => data(term, term+' '+object, 'They '+form+' '+object+' yesterday afternoon.')
    const good = make(correct), bad = make(incorrect)
    assert.equal(validateEntry(good.payload,term).valid,true,correct)
    assert.equal(validateEntry(bad.payload,term).valid,false,incorrect)
    assert.equal(clozeOf(learningWord(good)).answer,correct)
    assert.equal(clozeOf(learningWord({...bad,verification_status:'corrected'})),null,incorrect)
  }
})

test('full patterns, source isolation, plural nouns, fixed particles and split structures', async () => {
  const {validateEntry} = await import('../lexiloop/js/enrich.js')
  const {clozeOf, learningWord} = await import('../lexiloop/js/content-quality.js')
  for (const [term,pattern,en] of [
    ['evidence','strong evidence','We found no evidence at the scene.'],
    ['follow','follow up on','Please follow the instructions before you leave.'],
    ['report','report any injuries','Please report the burglary to the duty officer.'],
  ]) {
    const w = data(term,pattern,en,term === 'evidence' ? 'noun' : 'verb')
    w.payload.source_examples = [{en:'Original material',zh:'原文'}]
    assert.equal(validateEntry(w.payload,term).valid,false)
    assert.equal(clozeOf(learningWord(w)),null)
    assert.equal(learningWord(w).payload.source_examples[0].en,'Original material')
    assert.equal(w.payload.collocations.length,1)
  }
  for (const [term,pattern,en,answer,pos] of [
    ['injury','report any injuries','Neither driver reported any injuries.','injuries','noun'],
    ['keep posted','keep (someone) posted','Please keep me posted on any changes.','keep me posted'],
    ['make responsible for','make (someone) responsible for','They made him responsible for the log.','made him responsible for'],
    ['make up your mind','make up one’s mind','I made up my mind before lunch.','made up my mind'],
    ["trace sb.'s whereabouts","trace someone's whereabouts","They traced the suspect's whereabouts.","traced the suspect's whereabouts"],
    ['pick up','pick up','She picked it up off the floor.','picked it up'],
    ['follow up on','follow up on','We followed up on the complaint yesterday.','followed up on'],
  ]) {
    const w = data(term,pattern,en,pos)
    assert.equal(clozeOf(learningWord(w))?.answer,answer,term)
  }
})

test('different verdicts preserve word boundaries and accept contextual alternatives', async () => {
  const {judgeTyped, judgeSentenceOrder} = await import('../lexiloop/js/judge.js')
  assert.equal(judgeTyped('comfort','console',{zh:'安慰失落的人'}).verdict,'alt')
  assert.equal(judgeTyped('comfort','console',{zh:'给游戏机刷机'}).verdict,'unsure')
  assert.equal(judgeTyped('pacify','console',{zh:'安慰失落的人'}).verdict,'unsure')
  for (const [a,b] of [['setup','set up'],['pickup','pick up'],['login','log in']]) {
    assert.equal(judgeTyped(a,b).verdict,'unsure')
    assert.equal(judgeTyped(a,b,{spelling:true}).verdict,'wrong')
  }
  assert.equal(judgeSentenceOrder('Yesterday, the officer took a statement.','The officer took a statement yesterday.').verdict,'alt')
  assert.equal(judgeSentenceOrder('The witness the officer spoke to.','The officer spoke to the witness.').verdict,'unsure')
})

test('52 scoped old entries gain bilingual reviewed content while originals and manual edits survive', async () => {
  const {mediationEntries} = await import('../lexiloop/js/reviewed-language.js')
  const {assessContent,clozeOf,learningWord,repairDraft} = await import('../lexiloop/js/content-quality.js')
  assert.equal(mediationEntries.length,52)
  assert.equal(new Set(mediationEntries.map(r=>r[0])).size,52)
  for (const [normalized,topic] of mediationEntries) {
    const word = {id:1, normalized, lemma:normalized, payload:{topic,prompt_version:'colloc-v3',source_examples:[{en:'Original prompt.'}]}}
    const saved = JSON.stringify(word)
    const preview = learningWord(word)
    assert.equal(preview.id,1)
    assert.equal(preview.payload.source_examples[0].en,'Original prompt.')
    assert.equal(assessContent(preview).unmatchedExamples.length,0,normalized)
    assert.ok(clozeOf(preview),normalized)
    assert.equal(JSON.stringify(word),saved)
    assert.equal(repairDraft({...word,verification_status:'corrected'}),null,normalized)
    assert.equal(repairDraft({...word,payload:{...word.payload,topic:'Other topic'}}),null,normalized)
  }
})

test('export includes translated source examples and marks them separately', async () => {
  const {buildMarkdown,buildDocHtml} = await import('../lexiloop/js/exporter.js')
  const items = [{word:{normalized:'test',payload:{source_examples:[{en:'This is from the original document.',zh:'这句来自原文。'}]}}}]
  for (const format of [buildMarkdown, buildDocHtml]) {
    const text = format(items)
    assert.match(text,/原始导入例句/)
    assert.match(text,/from the original document/)
    assert.match(text,/这句来自原文/)
  }
})
