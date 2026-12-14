import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Field({ f }) {
  const [show, setShow] = useState(false)
  const cls = f.full ? 'full' : ''
  let input
  if (f.t === 'area') input = <textarea rows="3" defaultValue={f.v} placeholder={f.ph} />
  else if (f.o) input = <select defaultValue={f.o[0]}>{f.o.map((o) => <option key={o}>{o}</option>)}</select>
  else if (f.t === 'password') input = <div style={{ position: 'relative' }}><input type={show ? 'text' : 'password'} defaultValue="password" minLength={8} /><button type="button" className="pill" style={{ position: 'absolute', right: 6, top: 6 }} onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></div>
  else input = <input defaultValue={f.v} placeholder={f.ph} />
  return <div className={cls}><label>{f.l}</label>{input}</div>
}

export default function FormPage({ kicker, title, sub, fields, cta, to, auth, inline, foot }) {
  const go = useNavigate()
  const body = (<>
    {kicker && <p className="kick">{kicker}</p>}
    {inline ? <h2 style={{ fontSize: 24 }}>{title}</h2> : <h1 style={{ fontSize: auth ? 40 : undefined }}>{title}</h1>}
    {sub && <p>{sub}</p>}
    <form onSubmit={(e) => { e.preventDefault(); go(to) }}>
      <div className="f2">{fields.map((f) => <Field key={f.l} f={f} />)}</div>
      <div style={{ marginTop: 22 }}><button className={'btn' + (auth ? ' w' : '')}>{cta}</button></div>
    </form>
    {foot && <p>{foot[0]} <Link to={foot[1]}><b>{foot[2]}</b></Link></p>}
  </>)
  if (auth) return <div className="auth"><div>{body}</div><img src="/images/hero.jpg" alt="" /></div>
  return <div className="box">{body}</div>
}
