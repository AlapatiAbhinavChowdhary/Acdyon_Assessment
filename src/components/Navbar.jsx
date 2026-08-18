import { useState } from 'react';
import Mark from './Mark.jsx';
export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const go = id => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  return <header><nav className="nav wrap" aria-label="Main navigation"><button className="brand" onClick={() => go('top')}><Mark />ApplyFlow</button><div className={'navlinks ' + (open ? 'open' : '')}><button onClick={() => go('product')}>Product</button><button onClick={() => go('how')}>How it works</button><button onClick={() => go('features')}>Features</button><button className="mobile-cta" onClick={() => go('cta')}>Start organizing</button></div><div className="nav-actions"><button className="theme" onClick={toggleTheme} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode'}>{theme === 'dark' ? '☀' : '◐'}</button><button className="button nav-cta" onClick={() => go('cta')}>Start organizing <span>→</span></button><button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? '×' : '☰'}</button></div></nav></header>
}
