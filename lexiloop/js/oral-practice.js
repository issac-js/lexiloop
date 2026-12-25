import * as S from './store.js?v=142'
import { $, $$, confirmDialog, esc, fail, speak } from './ui.js?v=142'

// Fictional calls. The two versions train the same conversational move.
const prompts = [
  { id: 'mediation-evidence', title: '核对调查材料', versions: [
    { cue: 'The bicycle inspection is complete, and we have checked the available footage.', answer: 'Could you walk us through what the inspection and the footage showed?' },
    { cue: 'An officer reviewed the footage, but the inspection report is still pending.', answer: 'Could you share what the footage showed and let us know when the inspection report is available?' },
  ], note: '把已可查到的材料和仍待出具的报告分别问清楚。' },
  { id: 'mediation-costs', title: '核对索赔凭证', versions: [
    { cue: 'These are the total costs we are asking you to cover.', answer: 'Could we go through the itemized breakdown and the supporting documents?' },
    { cue: 'Part of the claim is for time I had to take off work.', answer: 'Do you have pay records or other documents showing the income you lost?' },
  ], note: '先问清具体项目和凭证，方便之后逐项核对。' },
  { id: 'mediation-agreement', title: '签字前问清条款', versions: [
    { cue: 'The agreement says this payment settles the claim.', answer: 'Could we go over exactly which claims this agreement covers before I sign?' },
    { cue: 'We have agreed on an amount. Can you sign today?', answer: 'I’d like to have a lawyer review the written terms before I sign.' },
  ], note: '把确认范围或请人审阅作为下一步，协议效力以实际条款和适用规则为准。' },
  { id: 'arrival', title: '确认是否到院', versions: [
    { cue: 'The van left campus ten minutes ago.', answer: 'Has the patient arrived at the hospital yet?' },
    { cue: 'The transport team picked the patient up at the residence hall.', answer: 'Has the receiving team confirmed that the patient has arrived?' },
  ], note: '先确认到院状态。交班时，如果只知道已出发，可以说 We haven’t confirmed their arrival yet.' },
  { id: 'payment', title: '核对付款编号', versions: [
    { cue: 'I sent the deposit on Tuesday, but they say they never got it.', answer: 'Do you have a transaction reference I can note down?' },
    { cue: 'My account was debited this morning, but the payment isn’t showing on their side.', answer: 'Could you give me the transaction reference so I can follow up?' },
  ], note: '问到交易编号就完成了这一步。是否到账需要另行确认。' },
  { id: 'dispute', title: '区分亲历与转述', versions: [
    { cue: 'My neighbor says someone shouted at her in the hall.', answer: 'Did you hear what happened yourself?' },
    { cue: 'A coworker told me there was an argument near the entrance.', answer: 'Did you see or hear any of it yourself?' },
  ], note: '问清来电人亲眼看到或亲耳听到的内容，方便交班时注明来源。' },
  { id: 'traffic', title: '询问伤情', versions: [
    { cue: 'Two cars just collided outside the gate.', answer: 'Is anyone injured?' },
    { cue: 'A driver backed into another car in the parking lot.', answer: 'Has anyone reported any injuries?' },
  ], note: '用简短直接的问题确认伤情。没有收到伤情报告时，交班保留这个范围。' },
  { id: 'missing', title: '确认最后联系时间', versions: [
    { cue: 'I haven’t been able to reach my friend all evening.', answer: 'When did you last hear from them?' },
    { cue: 'My roommate hasn’t replied since they went out.', answer: 'When did you last get a message or a call from them?' },
  ], note: '这里问的是最后收到消息的时间。还需要见面时间时，可以另问 When did you last see them?' },
  { id: 'handoff', title: '确认交接位置', versions: [
    { cue: 'The ambulance is here, but we can’t find the entrance.', answer: 'Which gate are you at? I can help you find the entrance.' },
    { cue: 'We’re outside a building. Where should we meet you?', answer: 'What building name can you see from there?' },
  ], note: '先确认对方眼前能辨认的标志，避免猜测位置。' },
  { id: 'separate', title: '先确认眼下是否安全', versions: [
    { cue: 'He followed me out of the room and he’s still yelling.', answer: 'Are you somewhere safe right now?' },
    { cue: 'We had an argument. She’s right outside my door.', answer: 'Are you safe where you are?' },
  ], note: '这一步只确认当前安全状况，再根据现场情况跟进。' },
  { id: 'drone', title: '确认是否仍能看到', versions: [
    { cue: 'I saw a drone above the courtyard a moment ago.', answer: 'Can you still see it from where you are?' },
    { cue: 'There was a drone moving toward the sports field.', answer: 'Is the drone still in sight?' },
  ], note: '先确认此刻是否仍能看到，再判断能不能继续询问当前方向。' },
]

const outcomes = {
  target: '独立用出目标表达',
  alternate: '独立用了其他说法',
  reference: '参考后练习',
}
const fields = [
  ['title', '练习名称', 40],
  ['first', '第一种英文来电', 240],
  ['second', '换一种英文来电', 240],
  ['answer', '两种来电都能用的英文参考回复', 240],
]
const storageKey = (id) => 'lexiloop.oral-practice.v1.' + encodeURIComponent(id)
let active = null

export function resetOralPractice() { active = null }

function readPractice(id) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(id)))
    return {
      custom: Array.isArray(saved?.custom) ? saved.custom : [],
      progress: saved?.progress && typeof saved.progress === 'object' ? saved.progress : {},
    }
  } catch (_) {
    return { custom: [], progress: {} }
  }
}

function savePractice(change) {
  const test = S.isTestSession()
  const practice = test ? active.practice : readPractice(active.owner)
  change(practice)
  active.practice = practice
  if (test) return
  try {
    localStorage.setItem(storageKey(active.owner), JSON.stringify(practice))
    active.error = ''
  } catch (_) {
    active.error = '当前设备无法保存这次记录。'
  }
}

export function oralToday() {
  const progress = readPractice(S.state.user?.id).progress
  const rows = Object.values(progress).filter(r => r?.day === S.todayKey())
  return { total: rows.length, independent: rows.filter(r => ['target', 'alternate'].includes(r.result)).length }
}

export function startOralPractice(quick = false) {
  const owner = S.state.user?.id
  active = { owner, practice: readPractice(owner), view: 'home', draft: {}, error: '', quick }
  if (quick) showRound()
}

function available() {
  const today = S.todayKey()
  const pending = [...active.practice.custom, ...prompts].filter(item => {
    const last = active.practice.progress[item.id]
    return !last || last.day < today
  })
  // New self-selected items come first, then the oldest scheduled practice.
  const priority = (item) => active.practice.progress[item.id]?.day || (item.id.startsWith('custom-') ? '' : active.quick ? '0000' : '9999')
  // 快练先给上次看过参考的场景换一种问法，下一次练过后轮换。
  const retry = item => active.quick && active.practice.progress[item.id]?.result === 'reference' &&
    !active.practice.progress[item.id]?.retry ? 0 : 1
  return pending.sort((a, b) => retry(a) - retry(b) || priority(a).localeCompare(priority(b)))
}

function showRound() {
  active.day = S.todayKey()
  active.round = available().slice(0, active.quick ? 1 : 3).map(item => {
    const last = active.practice.progress[item.id]
    const version = last?.version === 0 ? 1 : 0
    return { item, version, retry: last?.result === 'reference' && !last.retry, ...item.versions[version] }
  })
  if (!active.round.length) return
  Object.assign(active, { view:'answer', index:0, results:[], transcript:false, guided:false, error:'' })
}

function renderHome() {
  const size = available().length
  const custom = active.practice.custom
  const today = S.todayKey()
  const practiced = Object.values(active.practice.progress).filter(item => item?.day === today)
  return '<p class="muted">先听英文来电，再开口说下一句。每轮最多三题，第二天换一个情境。</p>' +
    '<p class="tiny">' + (size ? '今天还有 ' + size + ' 个情境可练。' : '今天的情境已练完，明天会换一组问法。') + '</p>' +
    (practiced.length ? '<p class="tiny">今日自评：' + Object.entries(outcomes).map(([key, label]) =>
      label + ' ' + practiced.filter(item => item.result === key).length + ' 题').join('，') + '</p>' : '') +
    (size ? '<button class="btn primary block" id="oral-start">开始练习</button>' : '') +
    (S.isTestSession() ? '<p class="tiny">测试模式的自评仅用于本轮。</p>' :
      '<button class="btn block" id="oral-create" style="margin-top:8px;">添加工作中卡住的表达</button>') +
    (custom.length && !S.isTestSession() ? '<details style="margin-top:12px;"><summary>自选练习（' + custom.length + '）</summary>' +
      custom.map(item => '<div class="row between" style="gap:8px;margin-top:6px;"><span>' + esc(item.title) +
        '</span><button type="button" class="btn" data-oral-remove="' + esc(item.id) + '" aria-label="移除' +
        esc(item.title) + '">移除</button></div>').join('') + '</details>' : '')
}

function renderForm() {
  return '<form id="oral-form"><h2>添加工作表达</h2><p class="tiny">把真实来电改写成练习场景。自选内容和自评保存在本机账号下。</p>' +
    fields.map(([key, label, max]) => '<div class="field"><label for="oral-' + key + '">' + label + '</label>' +
      '<input class="input" id="oral-' + key + '" name="' + key + '" maxlength="' + max + '" required ' +
      (key === 'title' ? '' : 'lang="en" ') + 'value="' + esc(active.draft[key] || '') + '"></div>').join('') +
    '<button type="submit" class="btn primary">保存练习</button> <button type="button" class="btn" id="oral-home">取消</button></form>'
}

function renderPrompt() {
  const question = active.round[active.index]
  const revealed = active.view === 'review'
  return '<p class="tiny">' + (active.index + 1) + ' / ' + active.round.length + '</p>' +
    '<div class="btn-group"><button class="btn primary" id="oral-play">播放来电</button>' +
    (active.transcript || revealed ? '' : '<button class="btn" id="oral-transcript">显示来电文字</button>') + '</div>' +
    (active.transcript || revealed ? '<p lang="en" id="oral-cue">' + esc(question.cue) + '</p>' : '') +
    (revealed ? '<h2>' + esc(question.item.title) + '</h2><p lang="en" id="oral-reference">' + esc(question.answer) + '</p>' +
      (question.item.note ? '<p class="tiny">' + esc(question.item.note) + '</p>' : '') +
      '<p class="tiny">' + (active.guided ? '先对照，再开口说一遍。' : '你刚才是怎样回应的？') + '</p>' +
      '<div class="btn-group">' + (active.guided ? ['reference'] : Object.keys(outcomes)).map(key =>
        '<button type="button" class="btn" data-oral-outcome="' + key + '">' + outcomes[key] + '</button>').join('') + '</div>' :
      '<p class="muted">像接电话一样，先开口说下一句。</p><div class="btn-group">' +
      '<button class="btn" id="oral-answered">我已开口</button><button class="btn" id="oral-guide">先看参考</button></div>')
}

function renderSummary() {
  if (active.quick) {
    const question = active.round[0]
    return '<h2>这一句练完了</h2><p>本次自评 · ' + outcomes[active.results[0]] + '</p>' +
      '<p class="muted">下次换个问法，再试着自己接话。能把意思说清楚就好。</p>' +
      '<details><summary>再看一句参考</summary><p lang="en">' + esc(question.answer) + '</p></details>' +
      '<p class="tiny">仅本机自评，不改变卡片排程。</p>'
  }
  return '<h2>本轮自评</h2><ul>' + Object.entries(outcomes).map(([key, label]) =>
    '<li>' + label + ' ' + active.results.filter(result => result === key).length + ' 题</li>').join('') +
    '</ul><button class="btn primary" id="oral-home">返回口头练习</button>'
}

export function renderOralPractice() {
  if (!active || active.owner !== S.state.user?.id) return ''
  const view = active.view
  const body = view === 'home' ? renderHome() : view === 'form' ? renderForm() :
    view === 'summary' ? renderSummary() : renderPrompt()
  return '<h1 class="page" id="oral-heading" tabindex="-1">听来电，练回应</h1><div class="card">' + body +
    (active.error ? '<p role="status" class="tiny">' + esc(active.error) + '</p>' : '') +
    '</div><button class="btn block" id="oral-exit">' + (active.quick ? '回到今日' : '返回练习场') + '</button>'
}

export function bindOralPractice(render, exit) {
  const s = active
  if (!s || s.owner !== S.state.user?.id) return
  const redraw = (focus) => {
    render()
    $(focus)?.focus()
  }
  const on = (id, handler) => { const button = $('#' + id); if (button) button.onclick = handler }
  on('oral-exit', () => exit(s.quick))
  on('oral-home', () => { s.view = 'home'; redraw('#oral-heading') })
  on('oral-start', () => { showRound(); redraw('#oral-play') })
  on('oral-create', () => {
    if (s.practice.custom.length >= 20) return fail('自选练习已满 20 条，请先移除一条。')
    s.view = 'form'
    s.draft = {}
    s.error = ''
    redraw('#oral-heading')
  })
  const form = $('#oral-form')
  if (form) {
    form.oninput = event => { s.draft[event.target.name] = event.target.value }
    form.onsubmit = event => {
      event.preventDefault()
      const data = new FormData(form)
      const [title, first, second, answer] = fields.map(([key, , max]) => String(data.get(key)).trim().slice(0, max))
      if (!title || !first || !second || !answer) return fail('请填完整来电和参考回复。')
      if (first.toLowerCase() === second.toLowerCase()) return fail('请把第二句来电换成另一种情境。')
      const id = 'custom-' + (crypto.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2))
      savePractice(data => { data.custom.unshift({ id, title, versions:[{ cue:first, answer }, { cue:second, answer }] }) })
      s.view = 'home'
      redraw('#oral-heading')
    }
  }
  $$('[data-oral-remove]').forEach(button => {
    button.onclick = async () => {
      const id = button.dataset.oralRemove
      if (!await confirmDialog({ title:'移除这条自选练习？', okText:'移除', danger:true })) return
      if (active !== s || s.owner !== S.state.user?.id) return
      savePractice(data => {
        data.custom = data.custom.filter(item => item.id !== id)
        delete data.progress[id]
      })
      redraw('#oral-heading')
    }
  })
  on('oral-play', () => {
    if (speak(s.round[s.index].cue)) return
    s.transcript = true
    redraw('#oral-play')
    fail('当前设备无法朗读，已显示来电文字。')
  })
  on('oral-transcript', () => { s.transcript = true; redraw('#oral-answered') })
  const reveal = (guided) => {
    s.guided = guided
    s.view = 'review'
    redraw('[data-oral-outcome]')
  }
  on('oral-answered', () => reveal(false))
  on('oral-guide', () => reveal(true))
  $$('[data-oral-outcome]').forEach(button => {
    button.onclick = () => {
      if (s.view !== 'review') return
      const result = button.dataset.oralOutcome
      const { item, version } = s.round[s.index]
      savePractice(data => { data.progress[item.id] = { day:S.todayKey(), version, result, retry: !!s.round[s.index].retry } })
      s.results.push(result)
      s.index++
      s.transcript = false
      s.view = s.index === s.round.length ? 'summary' : 'answer'
      redraw(s.view === 'answer' ? '#oral-play' : '#oral-heading')
    }
  })
}
