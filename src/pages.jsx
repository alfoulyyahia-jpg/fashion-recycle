import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { items, priceLabel, useFav } from './data.jsx'

const Wrap = ({ children }) => <div className="wrap sec">{children}</div>
const Li = ({ t, s, b }) => <div className="li"><div><b>{t}</b><small>{s}</small></div>{b && <b style={{ fontSize: 11 }}>{b}</b>}</div>

export function Card({ i }) {
  const [f, t] = useFav()
  return (<Link className="card" to={`/items/${i.id}`}><div className="im"><img src={i.img} alt={i.title} /><b className="tag">{i.type.toUpperCase()}</b>
    <button className="heart" aria-label="Save" onClick={(e) => { e.preventDefault(); t(i.id) }}>{f.includes(i.id) ? '♥' : '♡'}</button></div>
    <h3>{i.title}</h3><p>{i.brand} · {i.size} · {i.cond}</p><strong>{priceLabel(i)}</strong></Link>)
}

export function Welcome() {
  const { hash } = useLocation()
  useEffect(() => { if (hash) document.querySelector(hash)?.scrollIntoView() }, [hash])
  const steps = [['List what you don’t wear', 'Add photos, size, brand, and condition. Choose to sell, swap, or donate.'], ['Make a match', 'Find a piece you love, send an offer, or arrange an exchange in chat.'], ['Keep it in the loop', 'Send it on, or book a repair when a favorite piece needs a little care.']]
  return (<div className="wrap">
    <section className="hero"><p className="kick" style={{ color: '#fff' }}>⟳ The circular closet</p><h1>Give clothes<br /><em>a second life.</em></h1><p>Find your next favorite, pass on what you no longer wear, or repair the pieces you love.</p>
      <div className="row"><Link className="btn" to="/explore">Explore Clothes →</Link><Link className="btn o" to="/create-listing">Start Exchanging</Link></div></section>
    <section className="sec"><p className="kick">01 / The marketplace</p><div className="head"><h2>Fresh in the loop</h2><Link className="btn p" to="/explore">Explore all clothes →</Link></div><div className="grid">{items.map((i) => <Card key={i.id} i={i} />)}</div></section>
    <section className="sec" id="how"><p className="kick">02 / How it works</p><h2 style={{ marginBottom: 20 }}>Good clothes go around.</h2><div className="grid g3">{steps.map(([t, d], n) => <div className="box" key={t}><small>0{n + 1}</small><h3 style={{ margin: '14px 0 6px' }}>{t}</h3><p>{d}</p></div>)}</div></section>
    <section className="stats"><p className="kick" style={{ color: '#fff' }}>03 / Community impact</p><h2>Small swaps add up.</h2><div className="grid g3">{[['12.4k', 'Items rehomed'], ['3.8k', 'Swaps completed'], ['860', 'Pieces repaired']].map(([n, l]) => <div key={l}><div className="n">{n}</div><p>{l}</p></div>)}</div><p><small>Illustrative community figures</small></p></section>
    <section className="sec"><div className="split"><img src="/images/jacket.jpg" alt="" /><div><p className="kick">04 / Repair &amp; restore</p><h2>Mend what you love.</h2><p>Connect with repair partners for everything from a broken zipper to a favorite pair of jeans.</p><div><Link className="btn" to="/repair/book">Find a repair partner →</Link></div></div></div></section>
  </div>)
}

const groups = { Category: ['All clothing', 'Outerwear', 'Knitwear', 'Bottoms', 'Accessories'], Condition: ['Any', 'Like new', 'Very good', 'Good'], Price: ['Any price', '$0–$25', '$25–$75'] }
export function Explore() {
  const [q, setQ] = useState(''); const [type, setType] = useState('All items'); const [sort, setSort] = useState('new')
  const [f, setF] = useState({ Category: 'All clothing', Condition: 'Any', Price: 'Any price' })
  const ok = (i) => (type === 'All items' || i.type === type) && (f.Category === 'All clothing' || i.cat === f.Category) && (f.Condition === 'Any' || i.cond === f.Condition)
    && (f.Price === 'Any price' || (f.Price === '$0–$25' ? i.price <= 25 : i.price > 25 && i.price <= 75)) && `${i.title} ${i.brand}`.toLowerCase().includes(q.toLowerCase())
  const list = items.filter(ok).sort((a, b) => (sort === 'low' ? a.price - b.price : b.id - a.id))
  return (<Wrap><p className="kick">The circular closet / Marketplace</p><h1>Explore clothes</h1><p>Find your next favorite. Buy, swap, or give something good a new home.</p>
    <input style={{ margin: '20px 0 12px', padding: 14 }} placeholder="Search by item, brand, or keyword" value={q} onChange={(e) => setQ(e.target.value)} />
    <div className="row">{['All items', 'Buy', 'Exchange', 'Donate'].map((t) => <button key={t} className={'pill' + (t === type ? ' on' : '')} onClick={() => setType(t)}>{t}</button>)}</div>
    <div className="side" style={{ gridTemplateColumns: '210px 1fr', marginTop: 24, minHeight: 0, gap: 20 }}>
      <aside className="box" style={{ display: 'block', background: 'var(--sf)' }}><b>Filters</b>{Object.entries(groups).map(([g, o]) => <div key={g}><label>{g}</label>{o.map((x) => <div key={x}><label style={{ fontWeight: 400, margin: '4px 0' }}><input type="radio" name={g} checked={f[g] === x} onChange={() => setF({ ...f, [g]: x })} /> {x}</label></div>)}</div>)}</aside>
      <div><div className="head"><b>{list.length} items</b><select style={{ width: 160 }} value={sort} onChange={(e) => setSort(e.target.value)}><option value="new">Newest first</option><option value="low">Price: low to high</option></select></div>
        <div className="grid">{list.map((i) => <Card key={i.id} i={i} />)}</div>{!list.length && <p>No items match. Try clearing filters.</p>}</div></div></Wrap>)
}

export function Item() {
  const { id } = useParams(); const i = items.find((x) => x.id === +id) || items[0]; const [f, t] = useFav(); const act = i.type === 'Buy' ? [`Buy for $${i.price}`, `/checkout/${i.id}`] : i.type === 'Donate' ? ['Claim donation', `/donation/${i.id}`] : ['Request exchange', `/offer/${i.id}`]
  return (<Wrap><p className="kick">Explore / {i.cat} / {i.title}</p><div className="grid g2"><img src={i.img} alt={i.title} style={{ borderRadius: 16 }} />
    <div className="box"><b className="tag" style={{ position: 'static' }}>AVAILABLE · {i.type.toUpperCase()}</b><h1 style={{ fontSize: 36, margin: '14px 0 8px' }}>{i.title}</h1><p>{i.brand} · Size {i.size} · {i.cond}</p><h2>{priceLabel(i)}</h2>
      <Li t={i.seller} s="Brooklyn, NY · Member since 2024" b="Seller" /><div className="row" style={{ margin: '16px 0' }}><Link className="btn" to={act[1]}>{act[0]}</Link>{i.type === 'Buy' && <Link className="btn o" to={`/offer/${i.id}`}>Make an offer</Link>}<Link className="btn o" to="/messages">Message seller</Link><button className="btn o" onClick={() => t(i.id)}>{f.includes(i.id) ? '♥ Saved' : '♡ Save item'}</button></div><p>Tracked shipping available. Local pickup by arrangement.</p></div></div></Wrap>)
}

export function Messages() {
  const [m, setM] = useState([['them', 'Hey Maya! Would you swap your olive cargos for this knit?'], ['me', 'Hi Alex! That sounds good. Is the knit true to size?']]); const [v, setV] = useState('')
  return (<Wrap><p className="kick">My closet / Inbox</p><h1>Messages</h1><div className="grid g2" style={{ marginTop: 20, gridTemplateColumns: '1fr 2fr' }}>
    <div className="box"><h3>Conversations</h3><Li t="Alex Rivera" s="Could we swap for the cargos?" b="New" /><Li t="Jordan Lee" s="I shipped your jacket today." /><Li t="Green Stitch Co." s="Send us a photo of the zipper." /></div>
    <div className="box"><h3>Alex Rivera</h3>{m.map(([w, t], k) => <div key={k} className={'msg ' + (w === 'me' ? 'me' : '')}>{t}</div>)}
      <form className="row" style={{ marginTop: 16, flexWrap: 'nowrap' }} onSubmit={(e) => { e.preventDefault(); if (v.trim()) { setM([...m, ['me', v]]); setV('') } }}><input placeholder="Write a message…" value={v} onChange={(e) => setV(e.target.value)} /><button className="btn">Send</button></form></div></div></Wrap>)
}

export function Profile() {
  const [f] = useFav()
  return (<Wrap><p className="kick">My closet / Profile</p><h1>Profile &amp; favorites</h1><div className="box" style={{ margin: '20px 0' }}><div className="head" style={{ margin: 0 }}><div><h2>Maya Chen</h2><p>Brooklyn, NY · Individual member</p></div><Link className="btn o" to="/profile">Edit profile</Link></div></div>
    <div className="box"><h2 style={{ fontSize: 24 }}>Favorites</h2>{items.filter((i) => f.includes(i.id)).map((i) => <Link key={i.id} to={`/items/${i.id}`}><Li t={i.title} s={`${i.brand} · ${i.size} · ${i.cond}`} b={priceLabel(i)} /></Link>)}</div>
    <div className="box" style={{ marginTop: 20 }}><div className="head" style={{ margin: 0 }}><h2 style={{ fontSize: 24 }}>My listings</h2><Link className="btn" to="/create-listing">+ Create listing</Link></div><Li t="Olive utility cargos" s="Carhartt · 32 · Good" b="Live" /><Li t="Heavy canvas market tote" s="Unbranded · One size" b="Draft" /></div></Wrap>)
}

export function Orders() {
  const { id } = useParams(); const st = [['Order placed', 'Dec 2 · 10:24 AM', 1], ['Shipped', 'Dec 3 · 2:40 PM', 1], ['In transit', 'Dec 4 · 9:15 AM', 1], ['Delivered', 'Expected Dec 7–9', 0]]
  return (<Wrap><p className="kick">My purchases / Track order</p><h1>Order #{id}</h1><p>Vintage denim jacket · Purchased Dec 2, 2026</p><div className="grid g2" style={{ marginTop: 20, gridTemplateColumns: '2fr 1fr' }}>
    <div className="box"><b className="tag" style={{ position: 'static' }}>IN TRANSIT</b><h2 style={{ margin: '12px 0' }}>Expected Dec 7–9</h2>{st.map(([t, s, d]) => <Li key={t} t={`${d ? '✓' : '○'} ${t}`} s={s} />)}</div>
    <div className="box"><h3>Order summary</h3><Li t="Vintage denim jacket" s="Levi’s · M" /><p>Item $38.00 · Shipping $6.00</p><h3>Total $44.00</h3><div className="row" style={{ marginTop: 12 }}><Link className="btn o w" to="/messages">Message seller</Link></div></div></div></Wrap>)
}

export function Exchanges() {
  return (<Wrap><p className="kick">My closet / Exchanges</p><h1>Exchange requests</h1><p>Review incoming requests and see the status of swaps you’ve started.</p><div className="grid g2" style={{ marginTop: 20 }}>
    <div className="box"><h2 style={{ fontSize: 24 }}>Received</h2><Li t="Cream cotton knit" s="Alex offered a knit for your olive cargos." b="NEW · TODAY" /><div className="row" style={{ marginTop: 12 }}><Link className="btn" to="/offer/2">Review request</Link><Link className="btn o" to="/messages">Message Alex</Link></div></div>
    <div className="box"><h2 style={{ fontSize: 24 }}>Sent</h2><Li t="Olive utility cargos" s="Your offer to Sam is awaiting a reply." b="PENDING · DEC 1" /><div style={{ marginTop: 12 }}><Link className="btn o" to="/offer/3">View request</Link></div></div></div></Wrap>)
}

export function Dash({ name, kick, cta, stats, lists }) {
  return (<><div className="ban"><div><p className="kick" style={{ color: '#e8c9c6' }}>{kick}</p><h1 style={{ fontSize: 36 }}>{name}</h1></div><Link className="btn p" to={cta[1]}>{cta[0]}</Link></div>
    <div className="grid g3" style={{ margin: '16px 0' }}>{stats.map(([n, l]) => <div className="box" key={l}><h2>{n}</h2><p style={{ margin: 0 }}>{l}</p></div>)}</div>
    <div className="grid g2">{lists.map(([h, rows]) => <div className="box" key={h}><h3>{h}</h3>{rows.map((r) => <Li key={r[0]} t={r[0]} s={r[1]} b={r[2]} />)}</div>)}</div></>)
}

export function Sourcing() {
  const [req, setReq] = useState({}); const lots = [['Mixed denim', '40 kg', 'Northside Reuse · Brooklyn', 120, 'jacket'], ['Cotton tops', '25 kg', 'Loopback Studio · Queens', 70, 'knit'], ['Utility bottoms', '30 kg', 'East Borough Sorters · Newark', 88, 'cargos']]
  return (<Wrap><p className="kick">Factory workspace / Sourcing</p><h1>Source clothing in bulk</h1><p>Find sorted lots for recycling, resale, and material recovery.</p><div className="grid g3" style={{ marginTop: 20 }}>{lots.map(([t, w, s, p, im]) => <div className="card" key={t} style={{ padding: 14 }}><img src={`/images/${im}.jpg`} alt="" style={{ borderRadius: 10 }} /><h3 style={{ padding: '12px 0 0' }}>{t} · {w}</h3><p style={{ margin: '4px 0' }}>{s}</p><h3 style={{ padding: '4px 0 12px' }}>${p}</h3><button className="btn w" disabled={req[t]} onClick={() => setReq({ ...req, [t]: 1 })}>{req[t] ? 'Requested ✓' : 'Request bulk purchase'}</button></div>)}</div></Wrap>)
}

export function Queue() {
  const q = [['Replace denim zipper', 'RP-2042 · Maya Chen', 'New'], ['Mend trouser seam', 'RP-2039 · Alex Rivera', 'In repair'], ['Restore work jacket', 'RP-2036 · Sam Torres', 'Ready']]; const [s, setS] = useState(0); const [sent, setSent] = useState(false); const go = useNavigate()
  return (<Wrap><p className="kick">Factory workspace / Repair requests</p><h1>Repair management</h1><div className="grid g2" style={{ marginTop: 20, gridTemplateColumns: '1fr 2fr' }}>
    <div className="box"><h3>Repair queue</h3>{q.map((r, k) => <div key={k} onClick={() => { setS(k); setSent(false) }} style={{ cursor: 'pointer' }}><Li t={r[0]} s={r[1]} b={r[2]} /></div>)}<div style={{ marginTop: 14 }}><Link className="btn o w" to="/factory/services">Manage repair services</Link></div></div>
    <div className="box"><b className="tag" style={{ position: 'static' }}>{q[s][1].split(' · ')[0]} / {q[s][2].toUpperCase()}</b><h2 style={{ margin: '12px 0' }}>{q[s][0]}</h2><p>{q[s][1].split(' · ')[1]} · Denim jacket</p><div className="f2"><div><label>Quoted price</label><input defaultValue="$24.00" /></div><div><label>Turnaround</label><input defaultValue="5–7 business days" /></div></div>
      <div className="row" style={{ marginTop: 18 }}><button className="btn" onClick={() => setSent(true)}>{sent ? 'Quote sent ✓' : 'Send quote'}</button><button className="btn o" onClick={() => go('/messages')}>Message owner</button><Link className="btn o" to="/factory/returns">Return piece</Link></div></div></div></Wrap>)
}

export function Type() {
  const [t, setT] = useState('ind')
  return (<Wrap><p className="kick">Account setup / 01</p><h1>How will you use fashion?</h1><p>Choose the account that fits the way you want to keep clothes in circulation.</p><div className="grid g2" style={{ margin: '24px 0' }}>
    {[['ind', 'Individual', 'Sell, swap, donate, or repair pieces from your own closet.', '/signup', 'Continue as individual'], ['biz', 'Factory or recycler', 'Buy used clothing in bulk, manage repair jobs, and return restored pieces.', '/business/register', 'Continue as a business']].map(([k, h, d, to, c]) =>
      <div key={k} className="box" onClick={() => setT(k)} style={{ cursor: 'pointer', background: t === k ? 'var(--bl)' : undefined }}><p className="kick">{k === 'ind' ? 'Personal closet' : 'Business workspace'}</p><h2>{h} {t === k && '✓'}</h2><p>{d}</p><Link className={'btn w' + (t === k ? '' : ' o')} to={to}>{c}</Link></div>)}</div><p>Already have an account? <Link to="/login"><b>Log in</b></Link></p></Wrap>)
}
