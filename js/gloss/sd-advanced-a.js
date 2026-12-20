// Glossary terms added by the sd advanced lessons (part a). Same format as js/glossary.js.
export default {
  replica: { term: 'Replica', def: 'One copy of a database (or of some data) kept on another machine, so the data survives failures and reads can be shared out.' },
  'strong-consistency': { term: 'Strong consistency', def: 'Once a write has finished, every later read, from anyone, returns the new value.' },
  'eventual-consistency': { term: 'Eventual consistency', def: 'Copies may disagree for a short while after a write. If no new writes arrive, all reads eventually return the latest value.' },
  'read-your-writes': { term: 'Read-your-writes consistency', def: 'A promise that after you change something, you always see your own change, even if other people briefly see the old value.' },
  quorum: { term: 'Quorum', def: 'The number of copies that must take part for a read or write to count. With N copies, choosing R + W > N makes reads overlap the latest write.', eg: 'N = 3, W = 2, R = 2' },
  transaction: { term: 'Transaction', def: 'A group of database changes that act as one: either all of them happen, or none do.', eg: 'Take ₹500 from Asha and add ₹500 to Ben.' },
  acid: { term: 'ACID', def: 'Four promises of database transactions: Atomicity (all or nothing), Consistency (rules still hold), Isolation (others don’t see half-done work) and Durability (committed work survives a crash).' },
  'two-phase-commit': { term: 'Two-phase commit (2PC)', def: 'A way to commit one change across several databases: a coordinator first asks all of them to prepare and vote, then tells all of them to commit or roll back.' },
  saga: { term: 'Saga', def: 'A long job split into a chain of small local transactions. If one step fails, compensating steps undo the earlier ones in reverse order.' },
  'compensating-transaction': { term: 'Compensating transaction', def: 'A step that undoes the effect of an earlier step in a saga, by doing a new opposite action.', eg: 'Refund a payment; release reserved stock.' },
};
