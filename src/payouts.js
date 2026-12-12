import { summarizeRewards } from './rewards.js';

// Local UX simulation only. These methods never initiate transfers or collect financial credentials.
export const METHODS = [
  { id:'btc', name:'Bitcoin', subtitle:'BTC wallet', color:'btc', symbol:'\u20bf', destination:'Sample Bitcoin wallet' },
  { id:'paypal', name:'PayPal', subtitle:'USD account preview', color:'paypal', symbol:'P', destination:'sample@example.invalid' },
  { id:'mtn', name:'MTN MoMo', subtitle:'Uganda mobile money', color:'mtn', symbol:'MTN', destination:'Test MTN wallet (no real number)' },
  { id:'airtel', name:'Airtel Money', subtitle:'Uganda mobile money', color:'airtel', symbol:'a', destination:'Test Airtel wallet (no real number)' },
];
export const methodFor = id => METHODS.find(m => m.id === id);
export function walletSummary(space = {}) {
  const earned = summarizeRewards(space.rewards || []).total;
  const reserved = (space.payouts || []).filter(p => p.status === 'recorded').reduce((n,p) => n+p.sats,0);
  return {earned,reserved,available:Math.max(0,earned-reserved)};
}
export function requestPayout(space, {method,amount,id,at=Date.now()}) {
  if (!methodFor(method)) throw Error('Choose an available payout method.');
  const sats = Number(amount);
  if (String(amount).trim()==='' || !Number.isSafeInteger(sats) || sats<1) throw Error('Enter a whole number of sats greater than zero.');
  if (sats>walletSummary(space).available) throw Error('Not enough available credits.');
  const payouts=space.payouts||[];
  if (!id || payouts.some(p=>p.id===id)) throw Error('Duplicate test request.');
  return {...space,payouts:[...payouts,{id,method,sats,at,status:'recorded'}]};
}
export function cancelPayout(space,id,at=Date.now()) {
  return {...space,payouts:(space.payouts||[]).map(p=>p.id===id&&p.status==='recorded'?{...p,status:'cancelled',cancelledAt:at}:p)};
}
