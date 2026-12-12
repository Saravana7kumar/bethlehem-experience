import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronLeft, ChevronRight, Copy, Cross, Heart, Menu, Moon, Music2, Pause, Play, Send, Share2, Sparkles, Star, Sun, Volume2, VolumeX, X } from 'lucide-react';

const journey = [
  { number: '01', title: 'A promise in the quiet', place: 'Nazareth', text: 'A young woman receives a message that will change the story of the world. In the ordinary, something extraordinary begins.', verse: '“For with God nothing shall be impossible.”', reference: 'Luke 1:37 · KJV', reflection: 'What hope are you carrying, even if you cannot yet see how it will unfold?', tint: 'rose' },
  { number: '02', title: 'The road to Bethlehem', place: 'The journey', text: 'A long road. An uncertain night. And two people moving forward one faithful step at a time.', verse: '“And Joseph also went up… unto the city of David, which is called Bethlehem.”', reference: 'Luke 2:4 · KJV', reflection: 'Where might patience and trust be asking you to take the next small step?', tint: 'amber' },
  { number: '03', title: 'A light in the darkness', place: 'Bethlehem', text: 'There was no grand entrance. No palace. Just a child, a manger, and a promise of peace for all people.', verse: '“For unto you is born this day… a Saviour, which is Christ the Lord.”', reference: 'Luke 2:11 · KJV', reflection: 'What does the simplicity of this beginning mean to you today?', tint: 'gold' },
  { number: '04', title: 'Good news for everyone', place: 'The hillside', text: 'Shepherds keeping watch became the first to hear. The good news arrived not only for the powerful, but for everyone.', verse: '“Glory to God in the highest, and on earth peace, good will toward men.”', reference: 'Luke 2:14 · KJV', reflection: 'Who could use a little encouragement from you this Christmas?', tint: 'blue' }
];

const verseOfDay = { text: 'The people that walked in darkness have seen a great light.', ref: 'Isaiah 9:2 · KJV', note: 'A reminder that even in the longest night, hope can find its way in.' };

function StarField() {
  const stars = useMemo(() => Array.from({ length: 52 }, (_, i) => ({ left: `${(i * 37.7) % 100}%`, top: `${(i * 19.3) % 68}%`, delay: `${(i % 9) * 0.45}s`, size: i % 7 === 0 ? 3 : 1.5 })), []);
  return <div className="star-field" aria-hidden="true">{stars.map((s, i) => <i key={i} style={{ left: s.left, top: s.top, animationDelay: s.delay, width: s.size, height: s.size }} />)}</div>;
}

function BethlehemArt() {
  return <div className="bethlehem-art" aria-label="Illustration of Bethlehem beneath the star of Christmas" role="img">
    <div className="moon-glow" /><div className="distant-hill hill-one" /><div className="distant-hill hill-two" />
    <svg className="nativity-star" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2 59 38 94 20 67 49 98 72 60 63 50 99 40 63 2 72 33 49 6 20 41 38Z" fill="currentColor"/><circle cx="50" cy="50" r="7" fill="#fff7d9"/></svg>
    <div className="town town-back"><b/><b/><b/><b/><b/><b/></div><div className="town town-front"><b/><b/><b/><b/><b/><b/><b/></div>
    <div className="stable"><div className="stable-roof"/><div className="stable-body"><span className="stable-light"/><span className="manger"/></div></div>
    <div className="foreground-hill"/><div className="art-caption">BETHLEHEM · A NIGHT OF HOPE</div>
  </div>;
}

function Modal({ children, onClose, label }) {
  useEffect(() => { const onKey = e => e.key === 'Escape' && onClose(); window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [onClose]);
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <motion.section className="modal-card" role="dialog" aria-modal="true" aria-label={label} initial={{ y: 24, opacity: 0, scale: .98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 16, opacity: 0, scale: .98 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
      <button className="icon-button modal-close" onClick={onClose} aria-label="Close"><X size={18}/></button>{children}
    </motion.section>
  </motion.div>;
}

export default function App() {
  const [activeScene, setActiveScene] = useState(null);
  const [prayer, setPrayer] = useState(() => localStorage.getItem('bethlehem-prayer') || '');
  const [prayerSaved, setPrayerSaved] = useState(false);
  const [candleLit, setCandleLit] = useState(() => localStorage.getItem('bethlehem-candle') === 'true');
  const [letter, setLetter] = useState('');
  const [letterName, setLetterName] = useState('');
  const [letterReady, setLetterReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [toast, setToast] = useState('');
  const [activeTab, setActiveTab] = useState('hope');

  const playChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [523.25, 659.25].forEach((frequency, index) => {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, now + index * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.045, now + index * 0.12 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.12 + 0.55);
        oscillator.connect(gain); gain.connect(ctx.destination);
        oscillator.start(now + index * 0.12); oscillator.stop(now + index * 0.12 + 0.6);
      });
      window.setTimeout(() => ctx.close(), 1000);
    } catch {}
  };
  const notify = (msg) => { if (soundOn) playChime(); setToast(msg); window.clearTimeout(window.__bethlehemToast); window.__bethlehemToast = window.setTimeout(() => setToast(''), 2600); };
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  const savePrayer = () => { localStorage.setItem('bethlehem-prayer', prayer); setPrayerSaved(true); notify('Your reflection is saved on this device.'); };
  const toggleCandle = () => { const next = !candleLit; setCandleLit(next); localStorage.setItem('bethlehem-candle', String(next)); };
  const copyText = async (text, msg = 'Copied to clipboard.') => { try { await navigator.clipboard.writeText(text); notify(msg); } catch { notify('Copy is not available in this browser.'); } };
  const sharePage = async () => { const data = { title: 'Bethlehem — A Christmas Experience', text: 'A quiet moment to rediscover the hope of Christmas.', url: location.href }; if (navigator.share) { try { await navigator.share(data); } catch {} } else copyText(`${data.text} ${data.url}`, 'Link copied. Share a little hope.'); };
  const makeLetter = () => { if (!letter.trim()) return; setLetterReady(true); };
  const shareLetter = async () => { const text = `${letter.trim()}${letterName.trim() ? `\n— ${letterName.trim()}` : ''}\n\nA little light for your Christmas. ${location.href}`; if (navigator.share) { try { await navigator.share({ title: 'A Letter of Hope', text }); } catch {} } else copyText(text, 'Your letter is ready to share.'); };
  const toggleSound = () => { const next = !soundOn; setSoundOn(next); setToast(next ? 'Gentle chimes enabled.' : 'Sound effects off.'); window.clearTimeout(window.__bethlehemToast); window.__bethlehemToast = window.setTimeout(() => setToast(''), 2600); };

  return <div className="app-shell">
    <header className="site-header">
      <button className="brand" onClick={() => scrollTo('top')} aria-label="Bethlehem home"><span className="brand-mark"><Star size={16} fill="currentColor"/></span><span>BETHLEHEM<small>A CHRISTMAS EXPERIENCE</small></span></button>
      <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        <button onClick={() => scrollTo('journey')}>The story</button><button onClick={() => scrollTo('quiet')}>A quiet moment</button><button onClick={() => scrollTo('hope')}>Pass the light</button>
      </nav>
      <div className="header-actions"><button className="sound-toggle" onClick={toggleSound} aria-label={soundOn ? 'Turn chimes off' : 'Turn chimes on'}>{soundOn ? <Volume2 size={16}/> : <VolumeX size={16}/>}<span>Chimes {soundOn ? 'on' : 'off'}</span></button><button className="menu-toggle icon-button" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <main>
      <section className="hero" id="top">
        <StarField />
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}><span/> THE STORY THAT STILL GIVES HOPE</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .8 }}>A light was born.<br/><em>Hope found a home.</em></motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .55 }}>Step away from the noise. Take a little journey through the story of Christmas — and leave with a little more light to share.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .72 }}><button className="button button-gold" onClick={() => scrollTo('journey')}>Begin the journey <ArrowRight size={16}/></button><button className="text-button" onClick={() => scrollTo('quiet')}>Take a quiet moment <ArrowDown size={15}/></button></motion.div>
          <div className="hero-footnote"><span className="tiny-star">✳</span> A moment of wonder, open to everyone.</div>
        </div>
        <motion.div className="hero-art-wrap" initial={{ opacity: 0, scale: .94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .45, duration: 1.1, ease: [.2,.7,.2,1] }}><BethlehemArt /></motion.div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/><span>01 / 05</span></div>
      </section>

      <section className="intro-section section-pad" id="journey">
        <div className="section-kicker">01 — THE STORY</div><div className="intro-grid"><div><h2>Not just a story<br/>from <em>long ago.</em></h2></div><div className="intro-copy"><p className="lead">A quiet night. A humble beginning. A promise that changed how the world understands hope.</p><p>Move through four moments from the nativity story. Take your time. Read, reflect, and discover what this ancient story might mean in your life today.</p></div></div>
        <div className="journey-grid">{journey.map((scene, i) => <motion.button key={scene.number} className={`journey-card ${scene.tint}`} onClick={() => setActiveScene(i)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .08, duration: .6 }} whileHover={{ y: -7 }}>
          <div className="journey-card-top"><span>{scene.number}</span><span className="card-arrow"><ArrowUpRight size={17}/></span></div><div className="scene-art"><span className="scene-orb"/><span className="scene-horizon"/><span className="scene-symbol">{i === 0 ? '✧' : i === 1 ? '⌁' : i === 2 ? '✦' : '☼'}</span></div><div className="journey-card-bottom"><small>{scene.place.toUpperCase()}</small><h3>{scene.title}</h3><span className="read-link">Explore this moment <ArrowRight size={14}/></span></div>
        </motion.button>)}</div>
      </section>

      <section className="verse-section">
        <div className="verse-glow"/><div className="verse-inner"><span className="verse-mark">“</span><div className="section-kicker">A WORD TO CARRY WITH YOU</div><blockquote>{verseOfDay.text}</blockquote><div className="verse-reference">{verseOfDay.ref}</div><p>{verseOfDay.note}</p><button className="button button-outline" onClick={() => copyText(`${verseOfDay.text} — ${verseOfDay.ref}`, 'Verse copied.')}> <Copy size={14}/> Carry this verse</button></div>
      </section>

      <section className="quiet-section section-pad" id="quiet">
        <div className="quiet-art"><div className="quiet-halo"/><div className="candle-wrap"><div className={candleLit ? 'flame lit' : 'flame'}><i/></div><div className="candle"><span/></div><div className="candle-shadow"/></div><div className="quiet-art-caption">BE STILL. BREATHE. BEGIN AGAIN.</div></div>
        <div className="quiet-copy"><div className="section-kicker">02 — A QUIET MOMENT</div><h2>Make room for<br/><em>what matters.</em></h2><p className="lead">You don't need perfect words. Just a moment to be still, to be grateful, or to ask for strength.</p><p>This space is yours. Write a private prayer, a thought, or something you want to place in God's hands. It stays on this device — unless you choose to share it.</p><div className="prayer-box"><label htmlFor="prayer">A thought, a prayer, a little hope</label><textarea id="prayer" value={prayer} onChange={e => { setPrayer(e.target.value); setPrayerSaved(false); }} maxLength={600} placeholder="Today, I am thankful for…"/><div className="prayer-footer"><span>{prayer.length}/600 · Private on this device</span><button className="button button-dark" onClick={savePrayer} disabled={!prayer.trim()}>{prayerSaved ? <><Check size={15}/> Saved</> : <>Save reflection <ArrowRight size={15}/></>}</button></div></div><button className="candle-link" onClick={toggleCandle}><span className={candleLit ? 'mini-flame active' : 'mini-flame'}/> {candleLit ? 'Your candle is glowing. Extinguish it' : 'Light a candle for someone in your thoughts'}</button></div>
      </section>

      <section className="hope-section section-pad" id="hope">
        <div className="hope-heading"><div><div className="section-kicker">03 — PASS THE LIGHT</div><h2>A little hope<br/><em>travels a long way.</em></h2></div><p>Send a kind word to someone you love, someone you miss, or someone who might need a reminder that they matter.</p></div>
        <div className="letter-layout"><div className="letter-form"><div className="form-topline"><span>WRITE A LETTER OF HOPE</span><span>✳</span></div><label htmlFor="letter">Your message</label><textarea id="letter" value={letter} onChange={e => { setLetter(e.target.value); setLetterReady(false); }} maxLength={240} placeholder="May your home be filled with peace, your heart with hope, and your days with kindness…"/><div className="letter-form-bottom"><label htmlFor="letterName">FROM <input id="letterName" value={letterName} onChange={e => setLetterName(e.target.value)} maxLength={32} placeholder="Your name (optional)"/></label><span>{letter.length}/240</span></div><button className="button button-gold full-button" onClick={makeLetter} disabled={!letter.trim()}>Prepare my message <ArrowRight size={16}/></button></div>
          <AnimatePresence mode="wait">{letterReady ? <motion.div className="letter-preview" key="preview" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}><div className="preview-star">✦</div><small>A LITTLE LIGHT FOR YOU</small><p>{letter}</p><span>{letterName.trim() ? `— ${letterName.trim()}` : 'With love and hope'}</span><div className="preview-bottom"><button className="button button-dark" onClick={shareLetter}><Share2 size={15}/> Share this message</button><button className="plain-link" onClick={() => setLetterReady(false)}>Edit message</button></div></motion.div> : <motion.div className="letter-note" key="note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><div className="note-orbit"><div className="note-star">✦</div><span/><span/><span/></div><h3>Words can be<br/><em>a kind of light.</em></h3><p>Your message becomes a small keepsake you can share privately with someone who matters.</p><div className="note-stamp">SEALED WITH HOPE</div></motion.div>}</AnimatePresence>
        </div>
      </section>

      <section className="closing-section"><div className="closing-star">✦</div><div className="section-kicker">UNTIL THE LIGHT FINDS YOU AGAIN</div><h2>May hope find<br/><em>its way to you.</em></h2><p>Wherever this season finds you, may you know peace, feel loved, and have someone to share the light with.</p><div className="closing-actions"><button className="button button-gold" onClick={sharePage}><Share2 size={15}/> Share this experience</button><button className="text-button" onClick={() => scrollTo('top')}>Return to the beginning <ArrowUpRight size={15}/></button></div><div className="closing-rule"/><div className="closing-footer"><span>MADE WITH CARE, FOR THE SEASON OF HOPE</span><span>LUKE 2:11 · THE STORY OF CHRISTMAS</span></div></section>
    </main>

    <footer className="site-footer"><span className="footer-brand"><Star size={13} fill="currentColor"/> BETHLEHEM</span><span>A quiet Christmas experience · Free for everyone</span><button onClick={() => scrollTo('top')}>Back to top ↑</button></footer>

    <AnimatePresence>{activeScene !== null && <Modal onClose={() => setActiveScene(null)} label={journey[activeScene].title}><div className={`scene-modal-art ${journey[activeScene].tint}`}><span>THE STORY OF CHRISTMAS</span><b>{journey[activeScene].number}</b></div><div className="modal-content"><div className="section-kicker">{journey[activeScene].place.toUpperCase()} · MOMENT {journey[activeScene].number}</div><h2>{journey[activeScene].title}</h2><p className="modal-story">{journey[activeScene].text}</p><blockquote>{journey[activeScene].verse}</blockquote><small className="modal-ref">{journey[activeScene].reference}</small><div className="reflection-box"><Sparkles size={16}/><div><small>TAKE A MOMENT TO REFLECT</small><p>{journey[activeScene].reflection}</p></div></div><div className="modal-controls"><button className="button button-outline-dark" onClick={() => setActiveScene(v => Math.max(0, v - 1))} disabled={activeScene === 0}><ChevronLeft size={15}/> Previous</button><button className="button button-dark" onClick={() => activeScene === journey.length - 1 ? (setActiveScene(null), scrollTo('quiet')) : setActiveScene(v => v + 1)}>{activeScene === journey.length - 1 ? 'Take a quiet moment' : 'Next moment'} <ChevronRight size={15}/></button></div></div></Modal>}</AnimatePresence>
    <AnimatePresence>{toast && <motion.div className="toast" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}><Check size={15}/>{toast}</motion.div>}</AnimatePresence>
  </div>;
}
