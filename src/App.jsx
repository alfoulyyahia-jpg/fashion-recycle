import { useState } from 'react'
import { Routes, Route, Link, NavLink, Outlet, useNavigate, useParams } from 'react-router-dom'
import { items, priceLabel, FavProvider, useFav } from './data.jsx'
import { Welcome, Explore, Item, Messages, Profile, Orders, Exchanges, Dash, Sourcing, Queue, Type } from './pages.jsx'
import FormPage from './FormPage.jsx'

const pub = [['/explore', 'Explore'], ['/#how', 'How it works'], ['/repair/book', 'Repair'], ['/business/register', 'For factories']]
const member = [['/dashboard', 'Overview'], ['/profile', 'My listings'], ['/exchanges', 'Exchange requests'], ['/orders/RL-2481', 'My purchases'], ['/messages', 'Messages'], ['/profile', 'Favorites']]
const factory = [['/factory', 'Overview'], ['/factory/sourcing', 'Bulk sourcing'], ['/factory/repairs', 'Repair requests'], ['/factory/services', 'Services'], ['/factory/returns', 'Returns'], ['/messages', 'Messages']]

function Shell({ v, side }) {
  const [open, setOpen] = useState(false)
  const l = v === 'public' ? pub : [['/explore', 'Explore marketplace']]
  const nav = side === 'factory' ? factory : member
  return (<>
    <header className="nav"><Link className="logo" to="/">Fashion</Link><button className="burger" onClick={() => setOpen(!open)}>☰</button>
      <nav className={'links ' + (open ? 'open' : '')} onClick={() => setOpen(false)}>{v === 'public' && pub.map(([to, t]) => <NavLink key={t} to={to} className={({ isActive }) => (isActive && !to.includes('#') ? 'on' : '')}>{t}</NavLink>)}</nav>
      <div className="right">{v === 'public' ? <><Link to="/login">Log in</Link><Link className="btn" to="/signup">Join the loop</Link></> : <>{l.map(([to, t]) => <Link key={t} to={to}>{t}</Link>)}<Link className="btn" to="/dashboard">My workspace</Link></>}</div></header>
    {side ? <div className="side"><aside>{nav.map(([to, t]) => <NavLink key={t} to={to} end className={({ isActive }) => (isActive ? 'on' : '')}>{t}</NavLink>)}</aside><main><Outlet /></main></div> : <Outlet />}
    <footer className="foot"><span className="logo">Fashion</span><span>Explore · Repair · For factories · Help</span><span>© 2026 RELOOP</span></footer>
  </>)
}
const Bare = () => (<><header className="nav"><Link className="logo" to="/">fashion</Link><Link to="/explore">Back to marketplace ↗</Link></header><Outlet /></>)
const Wrap = ({ children }) => <div className="wrap sec">{children}</div>
const It = () => { const { id } = useParams(); return items.find((i) => i.id === +id) || items[0] }

function Offer() {
  const i = It(); const go = useNavigate()
  return <Wrap><p className="kick">Marketplace / Requests</p><h1>Exchange or make an offer</h1><div className="grid g2" style={{ marginTop: 24 }}>
    <FormPage inline title="Request an exchange" cta="Send exchange request" to="/messages" fields={[{ l: 'Your item', o: ['Olive utility cargos · 32', 'Cream cotton knit · S'] }, { l: 'Message', t: 'area', v: 'Would you trade your knit for these cargos?', full: 1 }]} />
    <FormPage inline title="Make a purchase offer" cta="Send offer" to="/messages" fields={[{ l: `Your offer (USD) · ${i.title}`, v: '$34.00', full: 1 }, { l: 'Message (optional)', t: 'area', v: 'Hi! Would you take $34?', full: 1 }]} /></div></Wrap>
}

export default function App() {
  return (<FavProvider><Routes>
    <Route element={<Shell v="public" />}><Route path="/" element={<Welcome />} /><Route path="/explore" element={<Explore />} /></Route>
    <Route element={<Bare />}>
      <Route path="/login" element={<FormPage auth kicker="Member access" title="Welcome back." sub="Log in to pick up where you left off." cta="Log in" to="/dashboard" foot={['New to RELOOP?', '/account-type', 'Create an account']} fields={[{ l: 'Email address', ph: 'you@example.com', full: 1 }, { l: 'Password', t: 'password', full: 1 }]} />} />
      <Route path="/signup" element={<FormPage auth kicker="Account setup / 02" title="Join the loop." sub="Create your RELOOP account to start selling, swapping, donating, and repairing." cta="Create account" to="/dashboard" foot={['Already in the loop?', '/login', 'Log in']} fields={[{ l: 'Full name', ph: 'Maya Chen', full: 1 }, { l: 'Email address', ph: 'you@example.com', full: 1 }, { l: 'Password', t: 'password', full: 1 }]} />} />
      <Route path="/account-type" element={<Type />} />
      <Route path="/business/register" element={<Wrap><FormPage kicker="Business account / 02" title="Register your business" sub="Set up a workspace for sourcing used clothing and offering repair services." cta="Create business account" to="/factory" fields={[{ l: 'Business name', v: 'Green Stitch Co.' }, { l: 'Business type', o: ['Repair and recycling', 'Factory', 'Reseller'] }, { l: 'Work email', v: 'hello@greenstitch.example' }, { l: 'Password', t: 'password' }, { l: 'Operating location', v: 'Brooklyn, NY', full: 1 }]} /></Wrap>} />
    </Route>
    <Route element={<Shell v="app" />}>
      <Route path="/items/:id" element={<Item />} /><Route path="/offer/:id" element={<Offer />} /><Route path="/messages" element={<Messages />} /><Route path="/profile" element={<Profile />} /><Route path="/orders/:id" element={<Orders />} /><Route path="/exchanges" element={<Exchanges />} />
      <Route path="/create-listing" element={<Wrap><FormPage kicker="My closet / New listing" title="Create a listing" sub="Give an unworn piece a new home." cta="Publish listing" to="/profile" fields={[{ l: 'Listing title', v: 'Heavy canvas market tote', full: 1 }, { l: 'Brand', ph: 'Unbranded' }, { l: 'Category', o: ['Accessories', 'Outerwear', 'Knitwear', 'Bottoms'] }, { l: 'Size', o: ['One size', 'XS', 'S', 'M', 'L', 'XL'] }, { l: 'Condition', o: ['Good', 'Very good', 'Like new'] }, { l: 'Listing type', o: ['Sell', 'Exchange', 'Donate'], full: 1 }, { l: 'Description', t: 'area', v: 'Heavy cream canvas with long shoulder straps.', full: 1 }]} /></Wrap>} />
      <Route path="/checkout/:id" element={<Wrap><FormPage kicker="Marketplace / Checkout" title="Review your purchase" sub="Check delivery and payment before placing your order." cta="Place order · $44.00" to="/orders/RL-2481" fields={[{ l: 'Recipient', v: 'Maya Chen', full: 1 }, { l: 'Shipping address', v: 'Brooklyn, NY 11201', full: 1 }, { l: 'Shipping method', o: ['Tracked shipping · $6.00'] }, { l: 'Payment method', o: ['Visa ending in 4242'] }]} /></Wrap>} />
      <Route path="/donation/:id" element={<Wrap><FormPage kicker="Marketplace / Donation" title="Claim this donation" sub="Give an everyday piece a new home." cta="Request donation" to="/messages" fields={[{ l: 'Preferred pickup', v: 'This weekend', full: 1 }, { l: 'Message to the donor', t: 'area', v: 'Hi! Is this available for pickup on Saturday?', full: 1 }]} /></Wrap>} />
      <Route path="/repair/book" element={<Wrap><FormPage kicker="Repair & restore / Request service" title="Book a repair" sub="Tell a repair partner what needs fixing. You'll receive a quote before committing." cta="Request repair quote" to="/messages" fields={[{ l: 'Item', v: 'Denim jacket', full: 1 }, { l: 'Service', o: ['Zipper replacement', 'Hem', 'Visible mending'], full: 1 }, { l: 'Repair notes', t: 'area', v: 'Front zipper jams halfway.', full: 1 }]} /></Wrap>} />
      <Route path="/factory/sourcing" element={<Sourcing />} /><Route path="/factory/repairs" element={<Queue />} />
      <Route path="/factory/services" element={<Wrap><FormPage kicker="Factory workspace / Service settings" title="Offer repair services" sub="Publish the services members can request from your business." cta="Publish service" to="/factory/repairs" fields={[{ l: 'Service name', v: 'Zipper replacement' }, { l: 'Starting price', v: '$24.00' }, { l: 'Typical turnaround', v: '5–7 business days' }, { l: 'Details', t: 'area', v: 'Repair or replace damaged zippers.' }]} /></Wrap>} />
      <Route path="/factory/returns" element={<Wrap><FormPage kicker="Factory workspace / Returns" title="Return a repaired piece" sub="Record the completed work and share the return tracking with the owner." cta="Mark as returned" to="/factory" fields={[{ l: 'Carrier', v: 'USPS Ground Advantage' }, { l: 'Tracking number', ph: 'Enter tracking number' }]} /></Wrap>} />
    </Route>
    <Route element={<Shell v="app" side="member" />}><Route path="/dashboard" element={<Dash name="Good to see you, Maya." kick="Your circular closet" cta={['+ Create listing', '/create-listing']} stats={[[4, 'Active listings'], [2, 'Exchange requests'], [1, 'Open purchase']]} lists={[['Recent activity', [['Vintage denim jacket', 'Purchase RL-2481 · Dec 2', 'In transit'], ['Olive utility cargos', 'Listing updated · Dec 1', 'Live']]], ['Exchange requests', [['Cream cotton knit', 'Alex wants to swap', 'New'], ['Olive utility cargos', 'Offer sent to Sam', 'Pending']]]]} />} /></Route>
    <Route element={<Shell v="app" side="factory" />}><Route path="/factory" element={<Dash name="Green Stitch Co." kick="Partner workspace" cta={['Browse bulk lots', '/factory/sourcing']} stats={[[4, 'Open bulk orders'], [6, 'Active repairs'], [2, 'Ready to return']]} lists={[['Repair queue', [['Replace denim zipper', 'RP-2042 · Maya Chen', 'New'], ['Mend trouser seam', 'RP-2039 · Alex Rivera', 'In repair']]], ['Bulk orders', [['Mixed denim · 40 kg', 'BK-107 · Northside Reuse', 'In transit'], ['Cotton tops · 25 kg', 'BK-102 · Loopback Studio', 'Received']]]]} />} /></Route>
  </Routes></FavProvider>)
}
