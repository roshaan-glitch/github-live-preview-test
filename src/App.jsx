import { useMemo, useState } from "react";

const seed = [
  { id: 1, title: "Connect GitHub repository", detail: "Repository linked and verified", done: true },
  { id: 2, title: "Create the React workspace", detail: "Vite and React are configured", done: true },
  { id: 3, title: "Run a production build", detail: "Validate the app with GitHub Actions", done: false },
];
const bars = [34, 52, 43, 68, 49, 78, 58, 88, 63, 75, 55, 96];
function Icon({ name }) {
  const p = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 6-7"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19 13.5a1.7 1.7 0 0 0 .4 1.8l.1.1-2.4 2.4-.1-.1a1.7 1.7 0 0 0-1.8-.4 1.7 1.7 0 0 0-1 1.5v.2h-3.4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.4l-.1.1-2.4-2.4.1-.1a1.7 1.7 0 0 0 .4-1.8 1.7 1.7 0 0 0-1.5-1H4v-3.4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.4-1.8l-.1-.1 2.4-2.4.1.1a1.7 1.7 0 0 0 1.8.4 1.7 1.7 0 0 0 1-1.5V3h3.4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.4l.1-.1 2.4 2.4-.1.1a1.7 1.7 0 0 0-.4 1.8 1.7 1.7 0 0 0 1.5 1h.2v3.4h-.2a1.7 1.7 0 0 0-1.5 1Z"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    moon: <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{p[name] || p.grid}</svg>;
}
export default function App() {
  const [active, setActive] = useState("Overview");
  const [dark, setDark] = useState(true);
  const [tasks, setTasks] = useState(seed);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("Your GitHub workspace is ready to explore.");
  const done = tasks.filter(t => t.done).length;
  const visible = useMemo(() => tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase())), [tasks, query]);
  const nav = [["Overview","grid"],["Analytics","chart"],["Projects","layers"],["Settings","settings"]];
  const select = name => { setActive(name); setNotice(name === "Overview" ? "You are viewing the workspace overview." : name + " view selected — this is an interactive preview."); };
  return <div className={dark ? "app dark" : "app light"}>
    <aside className="sidebar">
      <a className="brand" href="#" onClick={() => select("Overview")}><span className="brand-mark">✳</span><span>orbit<span className="dot">.</span><small>WORKSPACE</small></span></a>
      <div className="workspace"><span className="workspace-logo">G</span><span><b>GitHub Lab</b><small>Personal workspace</small></span><span className="chevron">⌄</span></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{nav.slice(0,3).map(([n,i])=><button key={n} className={active===n?"nav active":"nav"} onClick={()=>select(n)}><Icon name={i}/>{n}{n==="Projects"&&<small className="count">3</small>}</button>)}</nav>
      <div className="nav-label preferences">PREFERENCES</div>
      <button className={active==="Settings"?"nav active":"nav"} onClick={()=>select("Settings")}><Icon name="settings"/>Settings</button>
      <div className="sidebar-bottom"><div className="help"><span>✧</span><b>Building something?</b><p>Your next idea is one click away.</p><button onClick={()=>setNotice("Your next project starts with a clear idea.")}>Explore workspace <Icon name="arrow"/></button></div><div className="profile"><span className="avatar">R</span><span><b>Roshaan</b><small>Free workspace</small></span><i>•••</i></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> <b>{active}</b></div><div className="actions"><button aria-label="Search tasks" onClick={()=>document.getElementById("task-search")?.focus()}><Icon name="search"/></button><button aria-label="Notifications" onClick={()=>setNotice("You are all caught up. No new notifications.")} className="bell"><Icon name="bell"/><i/></button><span className="divider"/><button className="theme" aria-label="Toggle theme" onClick={()=>setDark(!dark)}><Icon name="moon"/></button><span className="avatar small">R</span></div></header>
      <div className="content">
        <section className="welcome"><div><div className="eyebrow"><i/> YOUR SPACE, IN MOTION</div><h1>{active==="Overview"?"Good morning, Roshaan":active}</h1><p>Here’s what’s happening with your workspace today.</p></div><button className="primary" onClick={()=>setNotice("New project action clicked. This demo keeps data in your browser session.")}><Icon name="plus"/>New project</button></section>
        <div className="notice"><span>✦</span>{notice}<button onClick={()=>setNotice("Your GitHub workspace is ready to explore.")}>×</button></div>
        <section className="stats">
          <article className="stat"><div className="stat-head">Active projects <span className="symbol violet"><Icon name="layers"/></span></div><strong>08 <em>↗ 12.5%</em></strong><small>Compared to last month</small><div className="mini-bars">{[25,38,32,55,42,67,60,82,62,90,76,100].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div></article>
          <article className="stat"><div className="stat-head">Tasks completed <span className="symbol green"><Icon name="check"/></span></div><strong>{24+done} <em>↗ 8.2%</em></strong><div className="progress"><i style={{width:(done/3*100)+"%"}}/></div><small>{done} of 3 demo setup tasks completed</small></article>
          <article className="stat"><div className="stat-head">Team members <span className="symbol orange">⌘</span></div><strong>12 <em className="neutral">+ 2 new</em></strong><div className="people"><i>R</i><i>A</i><i>M</i><i>S</i><b>+8</b></div><small>Across all workspaces</small></article>
          <article className="stat"><div className="stat-head">Workspace health <span className="symbol blue">✳</span></div><strong>98<sup>/100</sup><label>Excellent</label></strong><div className="health"><i/></div><small>All systems operational</small></article>
        </section>
        <section className="middle">
          <article className="panel activity"><div className="panel-head"><div><h2>Activity overview</h2><p>Your workspace performance</p></div><button className="select" onClick={()=>setNotice("Showing activity for the last 12 weeks.")}>Last 12 weeks⌄</button></div><div className="legend"><span><i/> Completed</span><span><i/> Created</span></div><div className="chart"><div className="axis"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="plot">{[0,25,50,75,100].map(x=><i className="gridline" key={x} style={{top:x+"%"}}/>)}<div className="bars">{bars.map((v,i)=><div className="pair" key={i}><i style={{height:v+"%"}}/><b style={{height:Math.max(15,v-22)+"%"}}/></div>)}</div></div></div><div className="months"><span>Oct 06</span><span>Oct 20</span><span>Nov 03</span><span>Nov 17</span><span>Dec 01</span><span>Dec 15</span></div></article>
          <article className="panel progress-panel"><div className="panel-head"><div><h2>Project progress</h2><p>Current sprint status</p></div><button className="dots" onClick={()=>setNotice("Project progress menu opened.")}>•••</button></div><div className="donut"><div><b>76%</b><small>COMPLETED</small></div></div><div className="progress-legend"><div><span><i className="v"/>Completed</span><b>76%</b></div><div><span><i className="m"/>In progress</span><b>18%</b></div><div><span><i className="o"/>Pending</span><b>6%</b></div></div></article>
        </section>
        <section className="bottom">
          <article className="panel tasks"><div className="panel-head"><div><h2>Getting started</h2><p>A few things to finish your setup</p></div><b className="done">{done}/3 DONE</b></div><label className="search"><Icon name="search"/><input id="task-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tasks..."/></label><div className="task-list">{visible.map(t=><button className="task" key={t.id} onClick={()=>setTasks(old=>old.map(x=>x.id===t.id?{...x,done:!x.done}:x))}><span className={t.done?"checkbox checked":"checkbox"}>{t.done&&<Icon name="check"/>}</span><span className="task-copy"><b className={t.done?"struck":""}>{t.title}</b><small>{t.detail}</small></span><span className={t.done?"status complete":"status pending"}>{t.done?"Completed":"Pending"}</span></button>)}{!visible.length&&<p className="empty">No matching tasks.</p>}</div></article>
          <article className="panel launch"><div className="orbit"><span>✳</span><i/><b>✦</b></div><div><div className="eyebrow">MADE FOR MOMENTUM</div><h2>Big ideas need a little orbit.</h2><p>Keep your projects moving and turn small steps into meaningful progress.</p><button onClick={()=>setNotice("Workspace tour started — explore the interactive controls.")}>Take a quick tour <Icon name="arrow"/></button></div></article>
        </section>
        <footer><span>© 2026 Orbit Workspace</span><span>Designed for focus ✳</span><span>Live preview experiment · v1.0</span></footer>
      </div>
    </main>
  </div>;
}
