import { useMemo, useState } from "react";

const people = [
  { id: "roshaan", name: "Roshaan", initials: "R", color: "sage", you: true },
  { id: "ayan", name: "Ayan", initials: "A", color: "peach" },
  { id: "rahul", name: "Rahul", initials: "R", color: "lavender" },
  { id: "sameer", name: "Sameer", initials: "S", color: "blue" },
];
const seedExpenses = [
  { id: 1, title: "Monthly groceries", category: "Ration", amount: 2450, paidBy: "ayan", date: "Today", split: ["roshaan","ayan","rahul","sameer"], icon: "basket" },
  { id: 2, title: "Milk & dairy", category: "Milk", amount: 680, paidBy: "rahul", date: "Today", split: ["roshaan","ayan","rahul","sameer"], icon: "milk" },
  { id: 3, title: "Gas cylinder", category: "Gas", amount: 1100, paidBy: "sameer", date: "Yesterday", split: ["roshaan","ayan","rahul","sameer"], icon: "flame" },
  { id: 4, title: "Vegetables", category: "Vegetables", amount: 530, paidBy: "roshaan", date: "Yesterday", split: ["roshaan","ayan","rahul","sameer"], icon: "carrot" },
  { id: 5, title: "Rice & atta", category: "Ration", amount: 1900, paidBy: "ayan", date: "22 Dec", split: ["roshaan","ayan","rahul","sameer"], icon: "wheat" },
  { id: 6, title: "Cleaning supplies", category: "Home", amount: 450, paidBy: "rahul", date: "21 Dec", split: ["roshaan","ayan","rahul","sameer"], icon: "sparkles" },
  { id: 7, title: "Drinking water", category: "Water", amount: 350, paidBy: "roshaan", date: "20 Dec", split: ["roshaan","ayan","rahul","sameer"], icon: "droplet" },
  { id: 8, title: "Tea & snacks", category: "Food", amount: 1000, paidBy: "sameer", date: "19 Dec", split: ["roshaan","ayan","rahul","sameer"], icon: "coffee" },
];
const money = n => "₹" + Math.round(n).toLocaleString("en-IN");
const person = id => people.find(p => p.id === id);
function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const paths = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></>,
    receipt: <><path d="M4 3h16v18l-3-2-3 2-2-2-3 2-2-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h3"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M16 15h.01"/><path d="M6 5V3h12v2"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    dots: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    close: <path d="m18 6-12 12M6 6l12 12"/>,
    basket: <><path d="m3 10 2 10h14l2-10zM8 10l4-7 4 7M8 14v3M12 14v3M16 14v3"/></>,
    milk: <><path d="M8 3h8l2 4v14H6V7zM8 3l-2 4h12l-2-4M6 11h12"/></>,
    flame: <><path d="M12 22c4 0 7-3 7-7 0-3-2-5-4-7 0 3-2 4-2 4 0-5-3-8-4-9 0 5-4 7-4 12a7 7 0 0 0 7 7Z"/><path d="M12 22c-2 0-3-2-3-4s2-3 3-5c2 2 3 3 3 5s-1 4-3 4Z"/></>,
    carrot: <><path d="m5 5 14 14M5 5c-2-2-2-4 0-4s4 0 4 2M5 5c-2 2-4 2-4 0s0-4 2-4M19 19c3-3 4-7 2-9-2-2-6-1-9 2s-4 7-2 9 6 1 9-2Z"/></>,
    wheat: <><path d="M12 22V3M12 8C7 8 6 5 6 3c4 0 6 2 6 5ZM12 13c-5 0-6-3-6-5 4 0 6 2 6 5ZM12 18c-5 0-6-3-6-5 4 0 6 2 6 5ZM12 8c5 0 6-3 6-5-4 0-6 2-6 5ZM12 13c5 0 6-3 6-5-4 0-6 2-6 5ZM12 18c5 0 6-3 6-5-4 0-6 2-6 5Z"/></>,
    sparkles: <><path d="m12 3 1.5 6.5L20 11l-6.5 1.5L12 19l-1.5-6.5L4 11l6.5-1.5zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/></>,
    droplet: <><path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/></>,
    coffee: <><path d="M4 8h13v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM17 10h2a2 2 0 1 1 0 4h-2M8 3v2M12 3v2"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    back: <path d="m15 18-6-6 6-6"/>,
    sliders: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></>,
    more: <><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></>,
  };
  return <svg {...common}>{paths[name] || paths.receipt}</svg>;
}
function Avatar({ id, size = "" }) { const p = person(id); return <span className={`avatar ${p.color} ${size}`}>{p.initials}</span>; }
function ExpenseRow({ item }) {
  const p = person(item.paidBy);
  return <div className="expense-row"><span className={`expense-icon ${item.icon}`}><Icon name={item.icon} size={19}/></span><span className="expense-main"><b>{item.title}</b><small>{item.category} · Paid by {p.name}</small></span><span className="expense-value"><b>{money(item.amount)}</b><small>{item.date}</small></span><Icon name="chevron" size={16}/></div>;
}
export default function App() {
  const [tab, setTab] = useState("Home");
  const [expenses, setExpenses] = useState(seedExpenses);
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Ration");
  const [paidBy, setPaidBy] = useState("roshaan");
  const [splitMode, setSplitMode] = useState("everyone");
  const [selected, setSelected] = useState(people.map(p => p.id));
  const [month, setMonth] = useState("December 2026");
  const [toast, setToast] = useState("");
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const shares = useMemo(() => {
    const out = Object.fromEntries(people.map(p => [p.id, { paid: 0, share: 0 }]));
    expenses.forEach(e => {
      out[e.paidBy].paid += e.amount;
      const ids = e.split.length ? e.split : people.map(p => p.id);
      ids.forEach(id => { out[id].share += e.amount / ids.length; });
    });
    return out;
  }, [expenses]);
  const net = id => shares[id].paid - shares[id].share;
  const myNet = net("roshaan");
  const addExpense = e => {
    e.preventDefault();
    if (!title.trim() || !Number(amount) || Number(amount) <= 0 || !selected.length) return;
    const ids = splitMode === "everyone" ? people.map(p => p.id) : selected;
    setExpenses([{ id: Date.now(), title: title.trim(), category, amount: Number(amount), paidBy, date: "Just now", split: ids, icon: ({Ration:"basket",Milk:"milk",Gas:"flame",Vegetables:"carrot",Home:"sparkles",Water:"droplet",Food:"coffee"})[category] || "basket" }, ...expenses]);
    setTitle(""); setAmount(""); setShowAdd(false); setTab("Expenses"); setToast("Expense added to this preview.");
    setTimeout(() => setToast(""), 2600);
  };
  const openAdd = () => { setShowAdd(true); setToast(""); };
  return <div className="phone-app">
    <header className="app-header">
      <div className="brandline"><span className="brand-icon"><Icon name="home" size={18}/></span><span><b>RoomKhata</b><small>GREEN HOUSE · ROOM 204</small></span></div>
      <button className="month-chip" onClick={() => setMonth(month === "December 2026" ? "November 2026" : "December 2026")}><Icon name="calendar" size={15}/>{month}<span>⌄</span></button>
    </header>
    <main className="screen">
      {tab === "Home" && <>
        <section className="greeting"><div><p>THURSDAY, 27 DECEMBER</p><h1>Room ka hisaab,<br/><em>ab simple.</em></h1></div><span className="home-art"><span>₹</span><i/><b>✳</b></span></section>
        <section className="balance-card"><div className="balance-top"><span>YOUR BALANCE</span><span className="live-dot">THIS MONTH</span></div><div className="balance-amount">{myNet >= 0 ? "+" : "−"}{money(Math.abs(myNet))}</div><p>{myNet < 0 ? "You need to pay your room" : "You are owed by the room"}</p><div className="balance-divider"/><div className="balance-foot"><span><small>You paid</small><b>{money(shares.roshaan.paid)}</b></span><span><small>Your share</small><b>{money(shares.roshaan.share)}</b></span><span><small>Room total</small><b>{money(total)}</b></span></div></section>
        <section className="quick-stats"><div><span className="stat-icon green-bg"><Icon name="receipt" size={17}/></span><span><b>{expenses.length}</b><small>Expenses</small></span></div><div><span className="stat-icon peach-bg"><Icon name="users" size={17}/></span><span><b>{people.length}</b><small>Room members</small></span></div><div><span className="stat-icon lilac-bg"><Icon name="wallet" size={17}/></span><span><b>{money(total)}</b><small>Total spent</small></span></div></section>
        <section className="section-block"><div className="section-heading"><div><h2>Room members</h2><p>Contribution this month</p></div><button onClick={()=>setTab("Members")}>See all <Icon name="arrow" size={14}/></button></div><div className="member-strip">{people.map(p=><button className="member-mini" key={p.id} onClick={()=>setTab("Members")}><Avatar id={p.id}/><b>{p.you?"You":p.name}</b><small className={net(p.id)>=0?"positive":"negative"}>{net(p.id)>=0?"+":"−"}{money(Math.abs(net(p.id)))}</small></button>)}</div></section>
        <section className="section-block recent-block"><div className="section-heading"><div><h2>Recent expenses</h2><p>Latest room purchases</p></div><button onClick={()=>setTab("Expenses")}>View all <Icon name="arrow" size={14}/></button></div><div className="expense-list">{expenses.slice(0,4).map(e=><ExpenseRow key={e.id} item={e}/>)}</div></section>
        <button className="floating-add" onClick={openAdd}><Icon name="plus" size={22}/><span>Add expense</span></button>
      </>}
      {tab === "Expenses" && <><div className="page-title"><div><p>YOUR ROOM RECORD</p><h1>Expenses</h1></div><button className="round-add" onClick={openAdd}><Icon name="plus"/></button></div><div className="summary-tile"><span>ROOM SPENDING</span><b>{money(total)}</b><small>{expenses.length} purchases recorded this month</small></div><div className="section-heading list-heading"><div><h2>All transactions</h2><p>Newest first</p></div><button className="filter-button" onClick={()=>setToast("All categories are currently shown.")}><Icon name="sliders" size={16}/> Filter</button></div><div className="expense-list full-list">{expenses.map(e=><ExpenseRow key={e.id} item={e}/>)}</div></>}
      {tab === "Members" && <><div className="page-title"><div><p>YOUR ROOMMATES</p><h1>Members</h1></div><span className="member-count">{people.length} people</span></div><div className="member-banner"><div className="stacked-avatars">{people.map(p=><Avatar key={p.id} id={p.id}/>)}</div><b>Green House · Room 204</b><small>All members share the room expenses</small></div><div className="section-heading list-heading"><div><h2>Contribution overview</h2><p>Paid vs. individual share</p></div></div><div className="member-cards">{people.map(p=><article className="member-card" key={p.id}><div className="member-card-top"><Avatar id={p.id}/><div><b>{p.name}{p.you?" (You)":""}</b><small>Room member</small></div><span className={net(p.id)>=0?"status-pill positive-pill":"status-pill negative-pill"}>{net(p.id)>=0?"Gets back":"Needs to pay"}</span></div><div className="member-numbers"><span><small>Paid</small><b>{money(shares[p.id].paid)}</b></span><span><small>Share</small><b>{money(shares[p.id].share)}</b></span><span><small>Net</small><b className={net(p.id)>=0?"positive":"negative"}>{net(p.id)>=0?"+":"−"}{money(Math.abs(net(p.id)))}</b></span></div></article>)}</div></>}
      {tab === "Balance" && <><div className="page-title"><div><p>SETTLE UP</p><h1>Room balance</h1></div><span className="settle-icon"><Icon name="wallet" size={20}/></span></div><div className="balance-summary"><span>YOUR CURRENT BALANCE</span><b className={myNet>=0?"positive":"negative"}>{myNet>=0?"+":"−"}{money(Math.abs(myNet))}</b><p>{myNet<0?"You need to pay this amount to settle your share.":"The room needs to return this amount to you."}</p></div><div className="section-heading list-heading"><div><h2>Who owes whom</h2><p>Based on contributions and equal split</p></div></div><div className="settlement-list">{people.filter(p=>net(p.id)<-0.5).map(debtor=>people.filter(p=>net(p.id)>0.5).map(creditor=><div className="settlement-row" key={debtor.id+creditor.id}><div className="settlement-people"><Avatar id={debtor.id}/><span><b>{debtor.you?"You":debtor.name}</b><small>pays</small></span><Icon name="arrow" size={16}/><Avatar id={creditor.id}/><span><b>{creditor.you?"You":creditor.name}</b><small>receives</small></span></div><b className="settle-amount">{money(Math.min(-net(debtor.id),net(creditor.id)))}</b></div>))}</div><p className="settle-note">Suggested settlements are an estimate based on the current expense split.</p></>}
    </main>
    <nav className="bottom-nav">{[["Home","home"],["Expenses","receipt"],["Members","users"],["Balance","wallet"]].map(([name,icon])=><button key={name} className={tab===name?"selected":""} onClick={()=>setTab(name)}><Icon name={icon} size={20}/><span>{name}</span></button>)}</nav>
    {toast && <div className="toast"><Icon name="check" size={16}/>{toast}</div>}
    {showAdd && <div className="modal-backdrop" onClick={()=>setShowAdd(false)}><form className="expense-modal" onSubmit={addExpense} onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><p>ROOM EXPENSE</p><h2>Add a purchase</h2></div><button type="button" onClick={()=>setShowAdd(false)}><Icon name="close"/></button></div><label className="field-label">What did you buy?</label><input className="text-field" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Monthly groceries" required/><label className="field-label">Amount</label><div className="amount-input"><span>₹</span><input type="number" min="1" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0" required/></div><label className="field-label">Category</label><select className="text-field" value={category} onChange={e=>setCategory(e.target.value)}>{["Ration","Milk","Gas","Vegetables","Home","Water","Food"].map(c=><option key={c}>{c}</option>)}</select><label className="field-label">Who paid?</label><div className="payer-options">{people.map(p=><button type="button" key={p.id} className={paidBy===p.id?"payer selected-payer":"payer"} onClick={()=>setPaidBy(p.id)}><Avatar id={p.id} size="tiny"/>{p.you?"You":p.name}{paidBy===p.id&&<Icon name="check" size={14}/>}</button>)}</div><label className="field-label">Split this expense</label><div className="split-options"><button type="button" className={splitMode==="everyone"?"split-option active-split":"split-option"} onClick={()=>{setSplitMode("everyone");setSelected(people.map(p=>p.id));}}><b>Everyone</b><small>Divide equally between all 4</small></button><button type="button" className={splitMode==="selected"?"split-option active-split":"split-option"} onClick={()=>setSplitMode("selected")}><b>Choose members</b><small>Only selected people share it</small></button></div>{splitMode==="selected"&&<div className="select-members">{people.map(p=><label key={p.id}><input type="checkbox" checked={selected.includes(p.id)} onChange={e=>setSelected(old=>e.target.checked?[...old,p.id]:old.filter(x=>x!==p.id))}/><Avatar id={p.id} size="tiny"/>{p.you?"You":p.name}</label>)}</div>}<button className="save-expense" type="submit" disabled={!title.trim()||!amount||Number(amount)<=0||!selected.length}>Save expense <Icon name="arrow" size={17}/></button><p className="local-note">UI preview only · Changes stay in this open session</p></form></div>}
  </div>;
}
