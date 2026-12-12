import React from 'react';
import { METHODS,methodFor,walletSummary } from './payouts.js';

function MethodMark({method}) {return <span className={'method-mark '+method.color} aria-hidden="true">{method.id==='airtel'?<img src={`${import.meta.env.BASE_URL}payments/airtel-money.svg`} alt="" width="40" height="40"/>:method.symbol}</span>}

export default class Payouts extends React.Component {
 state={method:'paypal',amount:'',error:'',notice:'',confirmed:false};
 render(){
 const {space,onRequest,onCancel}=this.props;
 const {method,amount,error,notice,confirmed}=this.state;
 const setMethod=method=>this.setState({method}),setAmount=amount=>this.setState({amount}),setError=error=>this.setState({error}),setNotice=notice=>this.setState({notice}),setConfirmed=confirmed=>this.setState({confirmed});
 const current=methodFor(method), summary=walletSummary(space), payouts=space.payouts||[];
 const submit=e=>{
  e.preventDefault();setError('');setNotice('');
  if(!confirmed){setError('Are you sure?');return;}
  try {onRequest(method,amount);setNotice('payout recorded.');setAmount('');setConfirmed(false);} catch(err){setError(err.message);}
 };
 return <section className="payout-section" aria-label="Payout methods and history">
  <div className="payout-heading"><div><span className="eyebrow reward-eyebrow">YOUR REWARDS WALLET</span><h2>Choose how to receive rewards</h2><p>Explore payment methods.</p></div><span className="payout-test-badge">Payouts</span></div>
  <div className="payout-methods" role="group" aria-label="Choose payout method">{METHODS.map(m=><button type="button" key={m.id} className={'payout-method '+(method===m.id?'method-selected':'')} aria-pressed={method===m.id} onClick={()=>{setMethod(m.id);setError('');setNotice('');setConfirmed(false);}}><MethodMark method={m}/><span><strong>{m.name}</strong><small>{m.subtitle}</small></span><span className="method-radio" aria-hidden="true"/></button>)}</div>
  <div className="payout-columns"><article className="reward-panel payout-form-panel"><div className="reward-section-head"><div><h2>{current.name} payout preview</h2><p>Use sample details to try the request flow.</p></div><MethodMark method={current}/></div>
  <div className="payout-available"><span>Available credits</span><strong>{summary.available.toLocaleString()} <small>sats</small></strong><small>{summary.reserved.toLocaleString()} sats reserved in requests</small></div>
  <form className="payout-form" onSubmit={submit}>
   <label>{method==='paypal'?'PayPal email':method==='btc'?'Bitcoin destination':'Mobile money  destination'}<input type="text" value={current.destination} readOnly aria-readonly="true"/></label>
   <label>Amount (sats)<div className="payout-amount-row"><input type="number" min="1" max={summary.available||1} step="1" inputMode="numeric" placeholder="0" value={amount} required onChange={e=>{setAmount(e.target.value);setNotice('');setError('');}}/><button type="button" className="btn outline" disabled={!summary.available} onClick={()=>{setAmount(String(summary.available));setError('');setNotice('');}}>Use all</button></div></label>
   
   {error&&<p className="form-error" role="alert">{error}</p>}{notice&&<p className="payout-notice" role="status">{notice}</p>}
   <button type="submit" className="btn primary full" disabled={!summary.available||!confirmed}>Process payout <span aria-hidden="true">→</span></button>
   {!summary.available&&<small className="reward-hint">Earn credits through eligible chat exchanges to get a payout.</small>}
  </form></article>
  <article className="reward-panel payout-history"><div className="reward-section-head"><div><h2>Payout activity</h2><p>Requests.</p></div><span className="payout-count">{payouts.length}</span></div>
  {payouts.length?<div className="payout-history-list">{[...payouts].reverse().map(p=>{const m=methodFor(p.method);return <div className="payout-history-row" key={p.id}><MethodMark method={m}/><div className="payout-row-info"><strong>{m.name}</strong><small>{new Date(p.at).toLocaleString()}</small><span className={'payout-status '+(p.status==='cancelled'?'cancelled':'')}>{p.status==='cancelled'?'cancelled':'· Not sent'}</span></div><div className="payout-row-total"><strong>{p.sats.toLocaleString()} <small>sats</small></strong>{p.status==='recorded'&&<button type="button" className="payout-cancel" onClick={()=>{if(onCancel(p.id)){setNotice('request cancelled. Credits returned.');setError('');}}}>Cancel!</button>}</div></div>})}</div>:<div className="reward-empty payout-empty"><span className="payout-empty-symbol" aria-hidden="true">↗</span><strong>No payout requests yet</strong><p>Your Bitcoin, PayPal and mobile money requests will appear here.</p></div>}
  </article></div>
 </section>;
}
}
