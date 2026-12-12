// Local-only UX prototype. Demo sats are not bitcoin, have no monetary value,
// and are never eligible for redemption. No financial/network operations here.
export const REWARD_PER_CHAT = 10;
export const DAILY_LIMIT = 100;
export const dayKey = (at = Date.now()) => new Date(at).toISOString().slice(0, 10);
export const btcEquivalent = sats => (sats / 100_000_000).toFixed(8);
export function summarizeRewards(ledger = [], at = Date.now()) {
  const day = dayKey(at);
  return {
    total: ledger.reduce((sum, item) => sum + item.sats, 0),
    today: ledger.filter(item => item.day === day).reduce((sum, item) => sum + item.sats, 0),
    exchanges: ledger.length,
  };
}
// Only a new, completed exchange with a different-country demo profile qualifies.
// One reward per profile per UTC day. No real money is created or transferred.
export function creditExchange(ledger = [], { person, account, message, reply, at = Date.now() }) {
  if (!account || !person || person.country === account.country || !message?.rewardEligible ||
      message.from !== 'me' || reply?.from !== 'them' || !message.id || !reply.id ||
      !message.text?.trim() || !reply.text?.trim()) return ledger;
  const day = dayKey(at);
  if (ledger.some(item => item.messageId === message.id || (item.personId === person.id && item.day === day))) return ledger;
  if (summarizeRewards(ledger, at).today + REWARD_PER_CHAT > DAILY_LIMIT) return ledger;
  return [...ledger, { id: `demo-${message.id}`, personId: person.id, messageId: message.id,
    name: person.name, country: person.country, at, day, sats: REWARD_PER_CHAT }];
}
