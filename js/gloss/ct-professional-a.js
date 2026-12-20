// Glossary terms added by the ct professional lessons (part a). Same format as js/glossary.js.
export default {
  crd: { term: 'CRD (CustomResourceDefinition)', def: 'A Kubernetes object that adds a new kind of object to the Kubernetes API, with its own name and fields.', eg: 'A CRD that adds the kind CronTab' },
  'custom-resource': { term: 'Custom resource', def: 'One object of a kind that a CRD added. On its own it only stores data; a controller makes it do something.' },
  'k8s-operator': { term: 'Operator (Kubernetes)', def: 'A controller plus custom resources that runs one app the way a skilled human would: setup, backups, upgrades and repairs.', eg: 'A database operator that takes nightly backups' },
};
