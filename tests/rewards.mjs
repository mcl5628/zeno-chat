import assert from 'node:assert/strict';
import { creditExchange, summarizeRewards, btcEquivalent, REWARD_PER_CHAT, DAILY_LIMIT } from '../src/rewards.js';
const at=Date.parse('2026-12-12T11:00:00Z'), account={id:'tester',country:'Uganda'}, person={id:1,name:'Demo Person',country:'Japan'};
const event=(n=1,p=person,time=at)=>({account,person:p,message:{id:`m${n}`,from:'me',text:'Hello!',rewardEligible:true},reply:{id:`r${n}`,from:'them',text:'Hi!'},at:time});
const first=creditExchange(undefined,event());
assert.equal(first.length,1);assert.equal(first[0].sats,REWARD_PER_CHAT);
assert.deepEqual(summarizeRewards(first,at),{total:10,today:10,exchanges:1});
assert.equal(creditExchange(first,event(2)),first); // same profile, same day
assert.equal(creditExchange(first,event()),first); // replay
assert.equal(creditExchange(first,{...event(3),message:{...event(3).message,rewardEligible:false}}),first); // legacy message
assert.equal(creditExchange(first,{...event(3),reply:null}),first);
assert.equal(creditExchange(first,event(3,{...person,country:'Uganda'})),first);
let ledger=first;for(let i=2;i<=20;i++) ledger=creditExchange(ledger,event(i,{...person,id:i}));
assert.equal(summarizeRewards(ledger,at).today,DAILY_LIMIT);
assert.equal(ledger.length,DAILY_LIMIT/REWARD_PER_CHAT);
const next=at+86400000;ledger=creditExchange(ledger,event(99,person,next));
assert.equal(summarizeRewards(ledger,next).today,REWARD_PER_CHAT);
assert.equal(summarizeRewards(ledger,next).total,DAILY_LIMIT+REWARD_PER_CHAT);
assert.equal(btcEquivalent(100),'0.00000100');
assert.equal(summarizeRewards().total,0);
assert.equal(JSON.parse(JSON.stringify(ledger)).length,11);
console.log('Demo reward rules, limits, replay protection, compatibility and arithmetic passed.');
