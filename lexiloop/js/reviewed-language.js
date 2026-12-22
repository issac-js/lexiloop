import { phraseSpan } from './phrase-match.js?v=141'

// Editorial sample sentences use fictional situations and generic wording.
export const mediationEntries = [
  ["traffic accident mediation","程序与身份","交通事故调解","traffic accident mediation","交通事故调解","Both drivers agreed to take part in traffic accident mediation.","两名司机都同意参加交通事故调解。"],
  ["police mediation","程序与身份","警方主持的调解","police-led mediation","警方主持的调解","Both parties agreed to take part in police-led mediation.","双方都同意参加警方主持的调解。"],
  ["traffic accident liability determination","程序与身份","道路交通事故责任认定","findings on responsibility for the accident","关于事故责任的认定结果","Have the traffic police issued their findings on responsibility for the accident?","交警公布事故责任认定结果了吗？"],
  ["traffic accident certificate","程序与身份","道路交通事故证明","document recording the facts of the accident","记载事故事实的文件","Could we see the document recording the facts of the accident?","我们可以看一下记载事故事实的文件吗？"],
  ["written mediation agreement","程序与身份","书面调解协议","written mediation agreement","书面调解协议","Could I have a copy of the written mediation agreement?","我可以拿一份书面调解协议吗？"],
  ["civil litigation","程序与身份","民事诉讼","pursue civil litigation","提起民事诉讼","One party decided to pursue civil litigation.","其中一方决定提起民事诉讼。"],
  ["impoundment receipt","程序与身份","自行车暂扣凭证","receipt for the impounded bicycle","自行车暂扣凭证","Do I need to bring the receipt for the impounded bicycle?","我需要带自行车暂扣凭证吗？"],
  ["restriction on leaving the country","程序与身份","限制出境","restriction on leaving the country","限制出境","Has a restriction on leaving the country been ordered in this case?","本案有正式的限制出境决定吗？"],
  ["designated bike lane","事故细节与责任","指定自行车道","designated bike lane","指定自行车道","Was the rider in the designated bike lane at the time?","事发时骑车人在指定自行车道内吗？"],
  ["pedestrian walkway","事故细节与责任","人行步道","pedestrian walkway","人行步道","The footage shows the pedestrian on the pedestrian walkway.","影像显示行人当时在人行步道上。"],
  ["right of way","事故细节与责任","有优先通行权","have the right of way","有优先通行权","Who had the right of way at that point?","在那个位置谁有优先通行权？"],
  ["a speed appropriate for the conditions","事故细节与责任","适合当时条件的速度","a safe speed for the conditions","与当时条件相适应的安全速度","Was the rider going at a safe speed for the conditions?","骑车人的速度是否与当时的条件相适应？"],
  ["braking distance","事故细节与责任","制动距离","measure the braking distance","测量制动距离","Did the inspection team measure the braking distance?","检测人员测量制动距离了吗？"],
  ["brake performance","事故细节与责任","制动性能","check the brake performance","检查制动性能","Did the technician check the brake performance?","技术人员检查制动性能了吗？"],
  ["technical inspection report","事故细节与责任","技术检验报告","review the bicycle inspection report","查看自行车检测报告","Could we review the bicycle inspection report?","我们可以查看自行车检测报告吗？"],
  ["bear full responsibility","事故细节与责任","承担全部责任","bear full responsibility","承担全部责任","Did the report say either party bore full responsibility?","报告里是否说有一方承担全部责任？"],
  ["bear primary responsibility","事故细节与责任","承担主要责任","be primarily responsible","承担主要责任","The report said the driver was primarily responsible.","报告说司机承担主要责任。"],
  ["share responsibility equally","事故细节与责任","承担同等责任","share responsibility equally","承担同等责任","Does the report say both parties share responsibility equally?","报告里说双方承担同等责任吗？"],
  ["bear secondary responsibility","事故细节与责任","承担较小一部分责任","bear a smaller share of responsibility","承担较小一部分责任","The report found that the other party bore a smaller share of responsibility.","报告认定另一方承担较小一部分责任。"],
  ["bear no responsibility","事故细节与责任","不承担责任","bear no responsibility","不承担责任","The report found that the cyclist bore no responsibility for the accident.","报告认定骑车人对这起事故不承担责任。"],
  ["allocation of responsibility","事故细节与责任","责任划分","explain how responsibility was divided","说明责任如何划分","Could you explain how responsibility was divided?","能否说明责任是如何划分的？"],
  ["humeral fracture","伤情与医疗凭证","肱骨骨折","a fracture of the humerus","肱骨骨折","The medical records show a fracture of the humerus.","病历显示为肱骨骨折。"],
  ["internal fixation surgery","伤情与医疗凭证","内固定手术","treated with internal fixation","采用内固定治疗","The discharge summary says the fracture was treated with internal fixation.","出院小结记载骨折采用内固定治疗。"],
  ["outpatient medical records","伤情与医疗凭证","门诊病历","provide the outpatient records","提供门诊病历","Could you provide the outpatient records for those visits?","能否提供那几次就诊的门诊病历？"],
  ["discharge summary","伤情与医疗凭证","出院小结","see the discharge summary","看出院小结","Could we see the discharge summary as well as the invoices?","除了发票，还能看一下出院小结吗？"],
  ["medical diagnostic certificate","伤情与医疗凭证","诊断证明书","a medical certificate stating the diagnosis","载明诊断的医学证明","Could you provide a medical certificate stating the diagnosis?","能否提供一份载明诊断的医学证明？"],
  ["official hospital invoice","伤情与医疗凭证","医院正式发票","the original hospital invoices","医院发票原件","Could we see the original hospital invoices?","我们可以看一下医院发票原件吗？"],
  ["amount covered by insurance","伤情与医疗凭证","保险支付的金额","the amount covered by insurance","保险支付的金额","Could you show the amount covered by insurance separately?","能否单独列出保险支付的金额？"],
  ["out-of-pocket expenses","伤情与医疗凭证","自付费用","pay out of pocket","自付","How much did you pay out of pocket?","你自付了多少钱？"],
  ["forensic disability assessment","伤情与医疗凭证","正式伤残评定","formal disability assessment","正式伤残评定","Has a formal disability assessment been arranged?","已安排正式伤残评定了吗？"],
  ["grade 10 disability","伤情与医疗凭证","十级伤残评定","a Grade 10 disability rating","十级伤残评定","Does the assessment report give a Grade 10 disability rating?","鉴定报告评定为十级伤残吗？"],
  ["itemized compensation breakdown","赔偿项目与协议条款","分项索赔明细","the itemized breakdown of the claim","分项索赔明细","Could we go through the itemized breakdown of the claim?","我们可以逐项核对索赔明细吗？"],
  ["medical expenses","赔偿项目与协议条款","医疗费索赔","claim for medical expenses","医疗费索赔","Which bills are included in the claim for medical expenses?","这项医疗费索赔包括哪些账单？"],
  ["lost wages","赔偿项目与协议条款","工资损失","show how much income you lost","证明实际收入损失的金额","Do you have pay records that show how much income you lost?","你有能证明实际收入损失金额的工资记录吗？"],
  ["nursing care expenses","赔偿项目与协议条款","护理费用","care costs","护理费用","How were the care costs calculated?","护理费是怎么算的？"],
  ["nutrition allowance","赔偿项目与协议条款","营养费或津贴，视具体制度而定","claim for additional nutrition costs","额外营养费用的索赔","What documents support the claim for additional nutrition costs?","哪些材料能证明额外营养费用这一项索赔？"],
  ["follow-up treatment costs","赔偿项目与协议条款","后续治疗费用","estimated costs of further treatment","后续治疗的估算费用","Are the estimated costs of further treatment listed separately?","后续治疗的估算费用单独列出了吗？"],
  ["removal of internal fixation hardware","赔偿项目与协议条款","取出内固定物","removing the plate and screws","取出钢板和螺钉","Does the estimate include the cost of removing the plate and screws?","估算包含取出钢板和螺钉的费用吗？"],
  ["transportation expenses","赔偿项目与协议条款","交通费用","claim travel expenses","申报交通费用","Please submit receipts if you are claiming travel expenses.","如需申报交通费，请提交票据。"],
  ["lump-sum settlement","赔偿项目与协议条款","一次性支付的和解","paid in one lump sum","一次性支付","Will the settlement amount be paid in one lump sum?","和解款项会一次性付清吗？"],
  ["full and final settlement","赔偿项目与协议条款","涵盖所列争议的最终和解","full and final settlement","涵盖所列争议的最终和解","Which claims does the full and final settlement cover?","这项最终和解涵盖哪些索赔？"],
  ["waive future claims","赔偿项目与协议条款","放弃进一步索赔的权利","waive the right to bring further claims","放弃进一步索赔的权利","Does either party waive the right to bring further claims about the accident?","是否有任何一方放弃了就这起事故进一步索赔的权利？"],
  ["full and final release","赔偿项目与协议条款","在约定范围内放弃索赔的文件","release of claims","放弃所列索赔的约定","Which claims are listed in the release of claims?","放弃索赔的约定列明了哪些索赔？"],
  ["payment method and deadline","赔偿项目与协议条款","付款方式和期限","the payment method and deadline","付款方式和期限","Could we put the payment method and deadline in writing?","我们能书面确认付款方式和期限吗？"],
  ["confirm receipt of payment","赔偿项目与协议条款","确认收款","confirm receipt of payment","确认收款","Could you confirm receipt of payment once it arrives?","款项到账后，你能确认一下吗？"],
  ["review the inspection findings","调解现场实用句型","核对检测结果","review the inspection findings","核对检测结果","Could we review the inspection findings before we discuss responsibility?","我们可以先核对检测结果，再讨论责任吗？"],
  ["assess each party's responsibility","调解现场实用句型","评估各方的责任","assess each party's responsibility","评估各方的责任","Based on the evidence so far, how do the traffic police assess each party’s responsibility?","根据目前的证据，交警如何判断各方责任？"],
  ["review the supporting documents","调解现场实用句型","核对证明材料","review the supporting documents","核对证明材料","Could we review the supporting documents for each item in the claim?","我们可以核对每项索赔的证明材料吗？"],
  ["document the actual loss of income","调解现场实用句型","提供实际收入损失的证明","document the actual loss of income","提供实际收入损失的证明","Do you have pay records that document the actual loss of income?","你有能证明实际收入损失的工资记录吗？"],
  ["clarify which claims are covered","调解现场实用句型","说清楚哪些索赔在涵盖范围内","clarify which claims are covered","说清楚哪些索赔在涵盖范围内","Could you clarify which claims are covered by this settlement?","能否说明这份和解涵盖哪些索赔？"],
  ["retrieve an impounded bicycle","调解现场实用句型","领回我被暂扣的自行车","retrieve my impounded bicycle","领回我被暂扣的自行车","When can I retrieve my impounded bicycle?","我什么时候能领回被暂扣的自行车？"],
  ["have a lawyer review the written terms","调解现场实用句型","请律师审阅书面条款","have a lawyer review the written terms","请律师审阅书面条款","I’d like to have a lawyer review the written terms before I sign.","签字前，我想请律师审阅书面条款。"],
]

const table = new Map(mediationEntries.map(row => [row[0], row]))
const fixedPhrase = (pattern, zh, en, translation, register = 'neutral') => ({
  pattern, zh, register, provenance:'editorial', type:'fixed phrase', examples:[{ en, zh:translation }],
})
const source = 'LexiLoop v140 语料修订 · https://github.com/issac-js/lexiloop/blob/main/docs/V140-LANGUAGE-QUALITY.md'
const dictionary = term => 'https://dictionary.cambridge.org/dictionary/english/' + term

function mediationDraft(w, row) {
  const p = w.payload || {}
  const [key, topic, meaning, pattern, zh, en, translation] = row
  if (topic !== p.topic || !['doc-v1','colloc-v3'].includes(p.prompt_version) ||
      w.verification_status === 'corrected' || p.correction_source || p.language_revision ||
      !p.source_examples?.length) return null
  const spoken = ['a safe speed for the conditions','pay out of pocket','review the supporting documents'].includes(pattern)
  // Omit secondary generated fields tied to the displaced sense. Keep original material and word identity.
  const payload = {...p, lemma:key, ipa:null, confidence:null, pos:['fixed phrase'],
    senses:[{pos:'fixed phrase',def_zh:meaning}], collocations:[fixedPhrase(pattern,zh,en,translation,spoken ? 'spoken' : 'neutral')],
    confusables:[], word_family:[], mnemonic:null, language_revision:'mediation-v140'}
  return { payload, source }
}

const specimen = new Map([
  ['console', ['console him for the loss of his job', 'console (someone)', '安慰难过的人', 'He lost his job and was devastated. She tried to console him.', '他失业后非常难过。她试着安慰他。']],
  ['pacify', ['pacify her crying', 'pacify (someone)', '使激动或不满的人平静下来', 'The airline offered refunds to pacify angry passengers.', '航空公司提出退款，以安抚愤怒的乘客。']],
  ['comfort', ['in her grief after the loss', 'comfort (someone)', '给予安慰', 'He comforted her after her father died.', '她父亲去世后，他安慰了她。']],
  ['reassure', ['checking the figures to reassure himself', 'reassure oneself', '确认后消除自己的疑虑', 'He checked the figures again to reassure himself that they were correct.', '他再次核对数字，确认无误后才放心。']],
  ['rear-end collision', ['the police reported a rear-end collision', 'cause a rear-end collision', '引发追尾事故', 'The sudden stop caused a rear-end collision.', '突然刹车引发了追尾事故。']],
  ['statement', ['gave a statement to the jury', 'give a statement to the police', '向警方作陈述', 'The witness gave a statement to the police.', '证人向警方作了陈述。']],
  ['slander', ['threatened to sue the magazine for slander', 'sue (someone) for slander', '以遭到口头诽谤为由起诉某人', 'He sued a former colleague for slander.', '他以遭到口头诽谤为由起诉了前同事。']],
  ['hair pin', ['pinned her hair up', 'use a hairpin', '用发卡', 'She used a hairpin to secure her hair.', '她用发卡把头发固定住。']],
  ['stemming from', ['the conflict is stemming from', 'stem from', '源于', 'The delay stemmed from a technical problem.', '延误源于一个技术问题。']],
  ['be with campus safety', ['be with campus safety initiatives', 'with Campus Safety', '来自校园安全部门', 'Hi, this is Alex with Campus Safety.', '你好，我是校园安全部门的 Alex。']],
  ['pedestrian', ['drivers must yield to pedestrians at the crossing', 'pedestrian crossing', '人行横道', 'The car stopped at the pedestrian crossing.', '汽车在人行横道前停下。']],
  ['sue', ['filed to sue for divorce', 'file for divorce', '提出离婚申请', 'She filed for divorce.', '她提出了离婚申请。']],
  ['stairwell', ['we had to take the stairs', 'in the stairwell', '在楼梯间里', 'The fire alarm sounded in the stairwell.', '楼梯间里响起了火警。']],
])
const approvedLessons = {
  console:'console、comfort 都可用于安慰难过的人。calm down 是让情绪平复，pacify 常涉及安抚激动或不满。',
  pacify:'电话里想让对方先冷静下来，可以说 Let’s take a moment to calm down. 安慰失落用 comfort 或 console。',
  statement:'陈述者 give a statement，经办人员 take a statement。正式到庭作证可说 testify in court。',
  slander:'词条含名词“口头诽谤”和动词“口头诽谤某人”。法律程序与术语按当地规则核对。',
  'rear-end collision':'cause 表示导致事故；report 表示通报事故。',
}
function specimenDraft(w, key, row) {
  const p = w.payload || {}
  if (p.language_revision) return null
  const [needle, pattern, zh, en, translation] = row
  const index = (p.collocations || []).findIndex(c => c.examples?.some(e => e.en?.toLowerCase().includes(needle)))
  if (index < 0) return null
  const collocations = p.collocations.slice()
  collocations[index] = fixedPhrase(pattern, zh, en, translation, key === 'be with campus safety' ? 'spoken' : 'neutral')
  if (key === 'console') collocations[index].examples.push({
    en:'The coach tried to console the player after the loss.',
    zh:'比赛失利后，教练试着安慰那名球员。',
  })
  if (key === 'statement') collocations.push(fixedPhrase('take a statement from (someone)','记录某人的陈述',
    'An officer took a statement from the witness.','一位民警记录了证人的陈述。','formal'))
  const lemma = key === 'hair pin' ? 'hairpin' : key
  const payload = {...p, lemma, collocations, language_revision:'example-v140'}
  if (['stemming from','be with campus safety','rear-end collision'].includes(key)) {
    payload.senses = [{pos:key === 'rear-end collision' ? 'noun' : 'fixed phrase',
      def_zh:key === 'rear-end collision' ? '追尾事故' : zh}]
    payload.ipa = null
    if (key === 'stemming from' || key === 'be with campus safety') {
      payload.collocations = [collocations[index]]
      payload.confusables = []
    }
  }
  if (key === 'slander') payload.senses = [{pos:'noun',def_zh:'口头诽谤'},{pos:'verb',def_zh:'口头诽谤某人'}]
  if (key === 'sue') {
    payload.collocations[index] = fixedPhrase('sue for damages','起诉索赔',
      'The cyclist sued for damages after the accident.','骑车人在事故后提起诉讼索赔。','formal')
    payload.confusables = [...(p.confusables || []),{word:'file for divorce',note:'日常说明“提出离婚申请”时可说 file for divorce。'}]
  }
  if (approvedLessons[key]) payload.confusables = [{word:lemma,note:approvedLessons[key]},...(payload.confusables || [])]
  return { payload, source: source + ' · ' + dictionary(lemma.replaceAll(' ', '-')) }
}

const glosses = new Map([
  ['deposit',['押金；订金','pay a security deposit','缴纳租赁押金','The tenant paid a security deposit by bank transfer.','租户通过银行转账缴纳了押金。','noun']],
  ['pallet',['货运托盘','on a wooden pallet','在木托盘上','The boxes arrived on a wooden pallet.','箱子运到时放在一个木托盘上。','noun']],
  ['pillow',['枕头','an extra pillow','另一个枕头','Could I have an extra pillow?','可以再给我一个枕头吗？','noun']],
  ['defer to',['听取并尊重某人的判断','defer to the medical team','尊重医疗团队的判断','I’ll defer to the medical team on that question.','这个问题我尊重医疗团队的判断。','fixed phrase']],
  ['proceed accordingly',['据此办理','proceed accordingly','据此办理','Please check the instructions and proceed accordingly.','请核对说明并按说明办理。','fixed phrase']],
  ['lodge a complaint',['正式提出投诉','lodge a complaint','正式提出投诉','The resident lodged a complaint about the noise.','住户正式投诉了噪声问题。','fixed phrase']],
])

export function reviewedLanguageDraft(w) {
  const key = String(w?.normalized || '').toLowerCase().trim()
  if (table.has(key)) return mediationDraft(w, table.get(key))
  if (specimen.has(key)) return specimenDraft(w, key, specimen.get(key))
  const legacy = w?.payload || {}
  if (!legacy.language_revision && key === 'future bloodline' && legacy.collocations?.some(c => c.pattern === 'the family bloodline')) {
    return { source:dictionary('bloodline'), payload:{...legacy, lemma:'bloodline', ipa:null,
      language_revision:'sense-v140', pos:['noun'], senses:[{pos:'noun',def_zh:'血统；世系'}],
      collocations:[fixedPhrase('the family bloodline','家族血统',
        'The historian traced the family bloodline back several generations.','历史研究者追溯了这个家族好几代的血统。')],
      confusables:[{word:'future generations',note:'泛指未来几代人。自己的后代可说 descendants。'}],
    }}
  }
  if (!legacy.language_revision && key === 'jug' && legacy.collocations?.some(c => c.pattern === 'a jug of water/milk')) {
    const payload = {...legacy, lemma:'jug', language_revision:'sense-v140',
      pos:['noun'], senses:[{pos:'noun',def_zh:'壶；罐'}],
      collocations:[fixedPhrase('a jug of water','一壶水','Could you bring a jug of water?','能拿一壶水来吗？')]}
    return {payload, source:dictionary('jug')}
  }
  if (!legacy.language_revision && key === 'scissor' && legacy.collocations?.some(c => c.pattern === 'scissor (something) off')) {
    const payload = {...legacy, lemma:'scissors', language_revision:'sense-v140', ipa:null,
      pos:['noun'], senses:[{pos:'noun',def_zh:'剪刀'}],
      collocations:[fixedPhrase('a pair of scissors','一把剪刀','Could you bring me a pair of scissors?','能给我拿把剪刀吗？')],
      confusables:[], word_family:[]}
    return {payload, source:dictionary('scissors')}
  }
  const p = w?.payload || {}
  if (!glosses.has(key) || p.language_revision || !/^colloc-v[23]$/.test(p.prompt_version || '') ||
      !p.senses?.length) return null
  const [meaning,pattern,zh,en,translation,pos] = glosses.get(key)
  if (p.senses.some(s => s.def_zh?.includes(meaning.split('；')[0]))) return null
  if (w.verification_status === 'corrected' && (key !== 'proceed accordingly' || w.lemma !== 'proceed')) return null
  const single = !key.includes(' ')
  return { source, payload:{ ...p, lemma:key, language_revision:'sense-v140', ipa:single ? p.ipa : null,
    pos:single ? [...new Set([pos,...(p.pos || [])])] : [pos],
    senses:[{pos,def_zh:meaning},...(single ? p.senses : [])],
    collocations:[fixedPhrase(pattern,zh,en,translation),...(single ? p.collocations || [] : [])] } }
}

export function languageReferenceValid(c, example) {
  return !!phraseSpan(c?.pattern, example?.en)
}
