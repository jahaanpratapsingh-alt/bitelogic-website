'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {Check,Plus,Minus,Wifi,BatteryFull,Signal,MessageCircle,Gift,LockKeyhole,Search,ChefHat,ReceiptText,Package,LayoutGrid,Coffee,ShoppingBag,QrCode,Smartphone,CheckCheck,X} from 'lucide-react';
import {Icon} from './Icon';

const menu=[{name:'Flat white',price:180,icon:'Coffee',note:'Your everyday favourite'},{name:'Margherita',price:320,icon:'Pizza',note:'Fresh basil. Classic comfort.'},{name:'Grilled sandwich',price:220,icon:'Sandwich',note:'Toasted just right'}];

export function PosDemo(){
 const [cart,setCart]=useState([1,1,0]);const [sent,setSent]=useState(false);
 const total=cart.reduce((sum,n,i)=>sum+n*menu[i].price,0);
 const add=(i:number)=>{setSent(false);setCart(x=>x.map((n,j)=>j===i?Math.min(n+1,9):n))};
 return <div className="pos-screen"><div className="demo-topbar"><span className="demo-wordmark">BiteLogic<span>.</span></span><span className="demo-location">The neighbourhood café</span><span className="avatar-tiny">JC</span></div><div className="pos-body"><aside className="pos-sidebar"><LayoutGrid/><ReceiptText/><ChefHat/><Package/></aside><div className="pos-menu"><div className="demo-heading"><div><span className="micro-label">COUNTER</span><h3>A good day, on order.</h3></div><Coffee size={24}/></div><div className="demo-search"><Search size={15}/> Find something good</div><div className="demo-tabs"><span className="selected">Popular</span><span>Coffee</span><span>Kitchen</span></div><div className="menu-grid">{menu.map((item,i)=><button className={'menu-item menu-item-'+i} key={item.name} onClick={()=>add(i)} aria-label={'Add '+item.name}><div className="menu-food"><Icon name={item.icon} size={40}/><span className="tiny-add"><Plus size={14}/></span></div><strong>{item.name}</strong><span>₹{item.price}</span></button>)}</div><div className="demo-hint"><span className="hint-line"/> Tap an item to try the example</div></div><div className="receipt-panel"><div className="receipt-title"><strong>Order #108</strong><span>Takeaway</span></div><div className="receipt-items">{menu.map((item,i)=>cart[i]>0&&<div className="receipt-item" key={item.name}><div><span>{item.name}</span><div className="qty-stepper"><button aria-label={'Remove one '+item.name} onClick={()=>{setSent(false);setCart(x=>x.map((n,j)=>j===i?Math.max(0,n-1):n))}}><Minus size={10}/></button><span>{cart[i]}</span><button aria-label={'Add one '+item.name} onClick={()=>add(i)}><Plus size={10}/></button></div></div><strong>₹{cart[i]*item.price}</strong></div>)}</div><div className="receipt-total"><span>Subtotal</span><strong>₹{total}</strong></div><button disabled={!total} className={'demo-send '+(sent?'demo-sent':'')} onClick={()=>setSent(true)}>{sent?<><Check size={15}/> Kitchen received</>:<><ChefHat size={15}/> Send to kitchen</>}</button><span className="receipt-caption">Example order • before taxes</span></div></div></div>
}

export function PhoneMenu({small=false}:{small?:boolean}){
 const [count,setCount]=useState(0);const [ordered,setOrdered]=useState(false);
 return <div className={`phone-frame ${small?'phone-small':''}`}><div className="phone-status"><span>9:41</span><span><Signal size={11}/><Wifi size={12}/><BatteryFull size={15}/></span></div><div className="phone-island"/><div className="phone-content"><div className="phone-brand"><Coffee size={18}/><strong>THE DAILY CUP</strong></div><span className="micro-label">FRESHLY MADE. JUST FOR YOU.</span><h3>A little<br/>pick-me-up.</h3><div className="phone-coffee-art"><Coffee size={66} strokeWidth={1.2}/><span>Good days<br/>start here.</span></div><div className="phone-menu-title"><strong>House favourites</strong><span>Menu</span></div>{menu.slice(0,2).map((item,i)=><div className="phone-menu-row" key={item.name}><div><strong>{item.name}</strong><span>₹{item.price}</span></div><button aria-label={'Add '+item.name+' to phone order'} onClick={()=>{setCount(c=>c+1);setOrdered(false)}}><Plus size={15}/></button></div>)}<button className="phone-cart" onClick={()=>{if(count===0)setCount(1);else setOrdered(true)}}>{ordered?<><Check size={15}/> Order received</>:count?`${count} item${count>1?'s':''} · Place example order`:'Try an order'}{!ordered&&<ShoppingBag size={14}/>}</button><span className="phone-note">Illustrative menu</span></div></div>
}

export function HeroStage(){
 const [mobile,setMobile]=useState(false);
 const [exampleOpen,setExampleOpen]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const launcher=useRef<HTMLButtonElement>(null);
 const headingId=useId();
 useEffect(()=>{
   const media=window.matchMedia('(max-width: 680px), (pointer: coarse)');
   const update=()=>setMobile(media.matches);
   update();media.addEventListener('change',update);
   return()=>media.removeEventListener('change',update);
 },[]);
 useEffect(()=>{
   if(!exampleOpen)return;
   const previous=document.body.style.overflow;
   document.body.style.overflow='hidden';
   return()=>{document.body.style.overflow=previous};
 },[exampleOpen]);
 useEffect(()=>{if(!mobile&&dialog.current?.open)dialog.current.close()},[mobile]);
 const openExample=()=>{
   if(!dialog.current||dialog.current.open)return;
   dialog.current.showModal();setExampleOpen(true);
 };
 const closeExample=()=>dialog.current?.close();
 const restoreFocus=()=>{setExampleOpen(false);launcher.current?.focus({preventScroll:true})};
 return <div className="hero-stage" aria-label="BiteLogic workflow example">
   <div className="hero-orbit" data-reveal data-motion="grow"/>
   <div className="hero-stage-label" data-reveal data-motion="drop" data-delay="150"><svg className="mini-mark" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 2v24M2 14h24M5.5 5.5l17 17M5.5 22.5l17-17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg> One smooth flow.</div>
   <div className="hero-tablet" data-reveal data-motion="grow" data-delay="120" inert={mobile} aria-hidden={mobile||undefined}><PosDemo/></div>
   <div className="hero-phone" data-reveal data-motion="drop" data-delay="300" inert={mobile} aria-hidden={mobile||undefined}><PhoneMenu small/></div>
   <img className="hero-mascot" data-reveal data-motion="grow" data-delay="370" src="/brand/mascot.png" alt="BiteLogic’s smiling brain chef mascot" width="180" height="204"/>
   <div className="sorted-stamp" data-reveal data-motion="drop" data-delay="450">Sorted<span>!</span></div>
   <div className="hero-stage-caption">Interactive example. Your setup is tailored to your outlet.</div>
   <button ref={launcher} type="button" className="button button-outline mobile-demo-launcher" onClick={openExample} aria-haspopup="dialog"><ReceiptText size={18}/>Try an order</button>
   <dialog ref={dialog} className="order-example-dialog" aria-labelledby={headingId} onClose={restoreFocus} onClick={event=>{
     if(event.target!==event.currentTarget)return;
     const rect=event.currentTarget.getBoundingClientRect();
     if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeExample();
   }}>
     <div className="order-example-heading"><div><span className="eyebrow">TRY THE WORKFLOW</span><h2 id={headingId}>A good day, on order.</h2></div><button type="button" className="order-example-close" onClick={closeExample} aria-label="Close order example" autoFocus><X size={22}/></button></div>
     <p className="order-example-intro">Add an item, adjust the quantity and send your example to the kitchen.</p>
     <div className="expanded-pos-example"><PosDemo/></div>
     <p className="order-example-note">An interactive illustration. No real order or payment is created.</p>
   </dialog>
 </div>;
}

function StockDemo(){const [sold,setSold]=useState(0);const ingredients=[['Coffee beans',24-sold,'packs'],['Pizza dough',18-sold,'portions'],['Milk',6-Math.floor(sold/2),'litres']];return <div className="data-demo"><div className="demo-heading"><div><span className="micro-label">STOCK OVERVIEW</span><h3>Keep an eye on the essentials.</h3></div><Package/></div><div className="inventory-table"><div className="inventory-head"><span>Ingredient</span><span>Available</span></div>{ingredients.map(([name,num,unit])=><div className="stock-item" key={name}><div><strong>{name}</strong><div className="stock-track"><span style={{width:`${Number(num)/25*100}%`}}/></div></div><span>{num} <small>{unit}</small></span></div>)}</div><button className="demo-action" disabled={sold>=5} onClick={()=>setSold(s=>s+1)}>{sold>=5?'Example complete':'Simulate a stock update'}</button><p className="demo-disclaimer">Illustrative quantities. Stock rules depend on your configuration.</p></div>}
function KitchenDemo(){const [step,setStep]=useState(0);return <div className="data-demo"><div className="demo-heading"><div><span className="micro-label">KITCHEN WORKFLOW</span><h3>A clearer handoff.</h3></div><ChefHat/></div><div className="kitchen-columns">{['Received','Preparing','Ready'].map((name,i)=><div className={'kitchen-column '+(i===step?'active':'')} key={name}><strong>{name}</strong>{i===step?<div className="kitchen-ticket"><span>ORDER #108</span><h4>Margherita</h4><p>1 × regular<br/>Extra basil</p><div className="ticket-dash"/><span>Takeaway</span></div>:<div className="ticket-empty">{i<step?<Check size={24}/>:'—'}</div>}</div>)}</div><button className="demo-action" onClick={()=>setStep(s=>(s+1)%3)}>{step===0?'Start preparing':step===1?'Mark ready':'Try the example again'}</button><p className="demo-disclaimer">Illustrative flow. Ticket and display setups vary by outlet.</p></div>}
function InsightsDemo(){const [period,setPeriod]=useState('Week');const vals=period==='Week'?[38,58,44,72,63,92,80]:[45,67,55,85,76,90,72];return <div className="data-demo"><div className="demo-heading"><div><span className="micro-label">BUSINESS INSIGHTS</span><h3>A clearer view of the day.</h3></div><div className="demo-switch">{['Week','Month'].map(p=><button aria-pressed={period===p} onClick={()=>setPeriod(p)} key={p}>{p}</button>)}</div></div><div className="insight-metrics"><div><span>Example sales</span><strong>{period==='Week'?'₹42,860':'₹1,82,400'}</strong></div><div><span>Example orders</span><strong>{period==='Week'?'128':'548'}</strong></div></div><div className="bar-chart" role="img" aria-label={`Illustrative ${period.toLowerCase()} sales chart`}>{vals.map((v,i)=><div key={i}><span style={{height:`${v}%`}}/><small>{period==='Week'?['M','T','W','T','F','S','S'][i]:`${i+1}`}</small></div>)}</div><p className="demo-disclaimer">Sample data only. Sales figures are not profit or performance claims.</p></div>}
function AccessDemo(){const [role,setRole]=useState('Counter');return <div className="data-demo"><div className="demo-heading"><div><span className="micro-label">TEAM ACCESS</span><h3>A place for every role.</h3></div><LockKeyhole/></div><div className="role-tabs">{['Counter','Manager','Owner'].map(r=><button key={r} aria-pressed={r===role} onClick={()=>setRole(r)}>{r}</button>)}</div>{['Take orders','Manage stock','Review business reports'].map((r,i)=><div className="permission-row" key={r}><span>{r}</span>{(role==='Owner'||i===0||(role==='Manager'&&i===1))?<Check size={19}/>:<LockKeyhole size={17}/>}</div>)}<p className="demo-disclaimer">Example roles. Actual permissions are agreed during setup.</p></div>}
export function LoyaltyDemo(){const [stamps,setStamps]=useState(3);return <div className="loyalty-demo"><div className="loyalty-card"><div><span>THE DAILY CUP</span><Gift size={24}/></div><h3>A little thank you.<br/>For coming back.</h3><div className="stamp-row">{[0,1,2,3,4].map(i=><span className={i<stamps?'earned':''} key={i}>{i<stamps?<Coffee size={21}/>:<Plus size={18}/>}</span>)}</div><div className="loyalty-rule">{stamps===5?'Your next coffee is on us.':`${5-stamps} more visit${stamps===4?'':'s'}. One well-earned coffee.`}</div></div><button className="demo-action" onClick={()=>setStamps(s=>s===5?0:s+1)}>{stamps===5?'Reset the example':'Try a reward stamp'}</button><p className="demo-disclaimer">Illustrative rewards programme. Your rules, agreed together.</p></div>}
function WhatsAppDemo(){const [offer,setOffer]=useState(false);return <div className="whatsapp-demo"><div className="chat-heading"><div className="chat-avatar"><Coffee/></div><div><strong>The Daily Cup</strong><span>Illustrative business conversation</span></div><MessageCircle/></div><div className="chat-content"><span className="chat-date">EXAMPLE CAMPAIGN</span><div className="chat-bubble"><strong>Your favourite table is waiting.</strong><p>A new seasonal menu, the coffee you love, and a little reason to drop by this weekend.</p><span>View our menu</span><small>10:42 <CheckCheck size={15}/></small></div>{offer&&<div className="chat-bubble outgoing"><p>That sounds like a plan. Let’s see the menu.</p><small>10:43 <CheckCheck size={15}/></small></div>}</div><button className="demo-action" onClick={()=>setOffer(!offer)}>{offer?'Reset conversation':'Preview the next step'}</button><p className="demo-disclaimer">A sample conversation, not a message sent to a customer.</p></div>}
function WebsiteDemo(){return <div className="website-demo"><div className="browser-bar"><span/><span/><span/><div>Your restaurant’s own website</div></div><div className="cafe-preview"><nav>THE DAILY CUP <span>Menu · Our story · Visit</span></nav><span className="micro-label">YOUR NEIGHBOURHOOD FAVOURITE</span><h3>Good coffee.<br/>Better company.</h3><div className="cafe-preview-art"><Coffee size={110} strokeWidth={1.1}/></div><a href="/contact?interest=marketing&solution=restaurant-websites" className="demo-action">Build a site for my restaurant</a></div><p className="demo-disclaimer">Illustrative restaurant website.</p></div>}
export function ProductDemo({kind='pos-billing'}:{kind?:string}){
 if(kind==='inventory')return <StockDemo/>;
 if(kind==='kitchen-workflow')return <KitchenDemo/>;
 if(kind==='business-insights')return <InsightsDemo/>;
 if(kind==='staff-access')return <AccessDemo/>;
 if(kind==='loyalty-rewards'||kind==='branded-apps')return <LoyaltyDemo/>;
 if(kind==='whatsapp-marketing')return <WhatsAppDemo/>;
 if(kind==='restaurant-websites')return <WebsiteDemo/>;
 if(kind==='qr-ordering'||kind==='qr-self-ordering')return <div className="qr-demo"><div className="qr-plaque"><QrCode size={94} strokeWidth={1.4}/><strong>Scan. Choose.<br/>Sorted.</strong><span>Example QR display</span><Smartphone size={23}/></div><PhoneMenu/></div>;
 return <div className="standalone-pos"><PosDemo/><p className="demo-disclaimer">Interactive example. Tap an item to build an order.</p></div>;
}
