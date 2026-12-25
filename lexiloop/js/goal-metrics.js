/**
 * goal-metrics.js — 目标完成度的纯计算（无 DOM、无 store 依赖，便于单测）
 *
 * 为什么单独成文件：达标口径曾经混用"作答次数"和"卡片数"，
 * 导致界面出现"还差几十张 / 待复习 0"这种永远补不齐的账。
 * 把这条算术抽成纯函数，才能在离线 CI 里锁死它。
 */

/**
 * @param {{doneCards:number, dueNow:number, doneNew:number, newGoal:number,
 *          needTest:boolean, testDone:boolean, isRest:boolean,
 *          pausedNew:boolean, dailyMax:number}} o
 * @returns {{dueToday:number, goalReviews:number, reviewMet:boolean, parts:number[], pct:number}}
 */
export function goalCompletion(o) {
  const doneCards = Math.max(0, Number(o && o.doneCards) || 0)
  const dueNow = Math.max(0, Number(o && o.dueNow) || 0)
  const doneNew = Math.max(0, Number(o && o.doneNew) || 0)
  const newGoal = Math.max(0, Number(o && o.newGoal) || 0)
  const dailyMax = Math.max(0, Number(o && o.dailyMax) || 0)

  /* 分母 = 今天已复习的卡 + 此刻仍到期的卡。
     卡片被 FSRS 推到明天后 dueNow 归零，分母自动收缩到 doneCards，当天即闭合。 */
  const dueToday = doneCards + dueNow
  const goalReviews = dailyMax ? Math.min(dailyMax, Math.max(dueToday, doneCards)) : dueToday

  const parts = [goalReviews ? Math.min(1, doneCards / goalReviews) : 1]
  if (!o.isRest && !o.pausedNew) parts.push(newGoal ? Math.min(1, doneNew / newGoal) : 1)
  if (o.needTest) parts.push(o.testDone ? 1 : 0)

  const pct = Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100)
  return { dueToday, goalReviews, reviewMet: dueNow === 0, parts, pct }
}

// 只分配练习量，不修改记忆参数。分钟是预算估算，不作倒计时。
export const TIME_CHOICES = [10, 15, 25, 35]
export function planMinutes(value) {
  return TIME_CHOICES.includes(Number(value)) ? Number(value) : 0
}

export function timeBudget(minutes, maxAnswers, daily, today) {
  const oral = Math.min(5, Math.round(minutes / 5))
  const previous = daily.filter(d => String(d.reviewed_on).slice(0, 10) < today && d.total >= 5)
    .sort((a, b) => String(b.reviewed_on).localeCompare(String(a.reviewed_on))).slice(0, 7)
  const times = previous.map(d => 60 * Number(d.minutes) / d.total)
    .filter(t => t > 0 && t <= 120).sort((a, b) => a - b)
  const seconds = times.length < 3 ? 24 : Math.min(60, Math.max(24, Math.round(times[Math.floor(times.length / 2)])))
  const limit = Math.min(maxAnswers, 80, Math.floor((minutes - oral) * 60 / seconds))
  const recent = previous.slice(0, 3)
  const attempts = recent.reduce((n, d) => n + Number(d.total), 0)
  const accuracy = recent.length === 3 && attempts >= 30 &&
    recent.every(d => d.correct != null && d.correct >= 0 && Number(d.correct) <= Number(d.total))
    ? Math.round(100 * recent.reduce((n, d) => n + Number(d.correct), 0) / attempts) : null
  return { minutes, oral, seconds, samples: times.length, limit, accuracy, easeOff: accuracy != null && accuracy < 80 }
}

// 每个新词给同词多卡和巩固留出空间，近期表现只用于减量。
export function freshBudget(plan, remaining, due, introduced, configured) {
  const slots = Math.max(remaining > 0 && !due && !introduced ? 1 : 0, Math.floor((remaining - due) / 3))
  return Math.max(0, Math.min(slots, Math.min(configured, plan.easeOff ? 2 : 4) - introduced))
}

// 仅计已有排程的下次到期，按本地自然日分桶。
export function dueForecast(cards, now) {
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  const bounds = Array.from({ length: 15 }, (_, i) => {
    const day = new Date(start)
    return day.setDate(day.getDate() + i)
  })
  const days = Array(14).fill(0)
  let overdue = 0
  for (const card of cards) {
    if (card.suspended || card.status === 'new' || card.due == null) continue
    const due = new Date(card.due).getTime()
    if (due < bounds[0]) { overdue++; continue }
    const end = bounds.findIndex(bound => bound > due)
    if (end > 0) days[end - 1]++
  }
  return { days, overdue }
}

// 对照同日重复与下个学习日该卡首次评级，不推断因果。
export function repeatSignals(rows, dayKey) {
  const byCard = new Map()
  for (const row of rows) {
    if (row.card_id == null || !row.created_at || row.is_test || ![1,2,3,4].includes(Number(row.grade))) continue
    const date = new Date(row.created_at)
    if (!Number.isFinite(date.getTime())) continue
    const key = dayKey(date)
    if (!byCard.has(row.card_id)) byCard.set(row.card_id, new Map())
    const days = byCard.get(row.card_id)
    const entry = days.get(key) || { count: 0, first: Infinity }
    entry.count++
    if (+date < entry.first) { entry.first = +date; entry.grade = Number(row.grade) }
    days.set(key, entry)
  }
  let repeated = 0, later = 0, hard = 0
  const ids = new Set()
  for (const [id, days] of byCard) {
    const dates = [...days.keys()].sort()
    dates.forEach((day, index) => {
      const item = days.get(day)
      if (item.count < 2) return
      repeated += item.count - 1
      const next = days.get(dates[index + 1])
      if (!next) return
      later++
      if (next.grade < 3) { hard++; ids.add(id) }
    })
  }
  return { repeated, later, hard, ids: [...ids] }
}
