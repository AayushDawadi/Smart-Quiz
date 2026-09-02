let ctx = null
let enabled = localStorage.getItem('smartquiz_sound') !== 'false'
const getCtx = () => { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)() } catch { return null } } return ctx }
const beep = (freq, dur, type = 'sine', vol = 0.25, delay = 0) => {
  if (!enabled) return
  const c = getCtx(); if (!c) return
  try {
    const o = c.createOscillator(), g = c.createGain()
    o.connect(g); g.connect(c.destination)
    o.type = type; o.frequency.setValueAtTime(freq, c.currentTime + delay)
    g.gain.setValueAtTime(vol, c.currentTime + delay)
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur)
    o.start(c.currentTime + delay); o.stop(c.currentTime + delay + dur)
  } catch {}
}
export const sounds = {
  toggle() { enabled = !enabled; localStorage.setItem('smartquiz_sound', String(enabled)); return enabled },
  isEnabled() { return enabled },
  click()     { beep(600, 0.08, 'sine', 0.12) },
  correct()   { beep(523,0.12,'sine',0.28,0); beep(659,0.12,'sine',0.28,0.12); beep(784,0.2,'sine',0.28,0.24) },
  wrong()     { beep(200,0.1,'sawtooth',0.18,0); beep(150,0.15,'sawtooth',0.18,0.1) },
  victory()   { beep(523,0.1,'sine',0.28,0); beep(659,0.1,'sine',0.28,0.1); beep(784,0.1,'sine',0.28,0.2); beep(1047,0.4,'sine',0.35,0.3) },
  fail()      { beep(400,0.15,'sine',0.22,0); beep(300,0.2,'sine',0.22,0.18); beep(220,0.3,'sine',0.22,0.38) },
  start()     { beep(600,0.1,'sine',0.22,0); beep(750,0.1,'sine',0.22,0.15); beep(900,0.2,'sine',0.28,0.3) },
  navigate()  { beep(440,0.06,'sine',0.08) },
  badge()     { beep(784,0.1,'sine',0.28,0); beep(988,0.1,'sine',0.28,0.1); beep(1175,0.3,'sine',0.32,0.2) },
  timerWarn() { beep(880,0.08,'sine',0.2) },
  submit()    { beep(440,0.08,'sine',0.18,0); beep(550,0.15,'sine',0.18,0.08) },
}
export default sounds
