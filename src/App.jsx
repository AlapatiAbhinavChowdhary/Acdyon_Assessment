import { useEffect, useState } from 'react';
import { useTheme } from './hooks/useTheme.js';
import Navbar from './components/Navbar.jsx';
import DashboardDemo from './components/DashboardDemo.jsx';
import Footer from './components/Footer.jsx';
import { Hero, HowItWorks, Features, Philosophy, FinalCTA } from './components/Sections.jsx';
const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
export default function App(){const [theme,toggleTheme]=useTheme();const [toast,setToast]=useState(false);useEffect(()=>{let keys=[];const handle=e=>{keys=[...keys,e.key].slice(-10);if(keys.join('|')===code.join('|')){setToast(true);setTimeout(()=>setToast(false),3500)}};addEventListener('keydown',handle);return()=>removeEventListener('keydown',handle)},[]);return <><Navbar theme={theme} toggleTheme={toggleTheme}/><main><Hero/><DashboardDemo/><HowItWorks/><Features/><Philosophy/><FinalCTA/></main><Footer/>{toast&&<div className="toast" role="status"><span>✦</span> Application unlocked. Now go get it.</div>}</>}
