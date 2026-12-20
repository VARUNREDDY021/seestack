// Glossary terms added by the ct professional lessons (part a). Same format as js/glossary.js.
export default {
  crd: { term: 'CRD (CustomResourceDefinition)', def: 'A Kubernetes object that adds a new kind of object to the Kubernetes API, with its own name and fields.', eg: 'A CRD that adds the kind CronTab' },
  'custom-resource': { term: 'Custom resource', def: 'One object of a kind that a CRD added. On its own it only stores data; a controller makes it do something.' },
  'k8s-operator': { term: 'Operator (Kubernetes)', def: 'A controller plus custom resources that runs one app the way a skilled human would: setup, backups, upgrades and repairs.', eg: 'A database operator that takes nightly backups' },
  'node-affinity': { term: 'Node affinity', def: 'Rules in a pod that steer it towards nodes with certain labels. Required rules must be met; preferred rules only add points.' },
  'pod-anti-affinity': { term: 'Pod anti-affinity', def: 'A rule that keeps a pod away from nodes or zones that already run certain other pods, often copies of the same app.' },
  taint: { term: 'Taint', def: 'A mark on a node that keeps pods off it unless they have a matching toleration.', eg: 'kubectl taint nodes node1 key1=value1:NoSchedule' },
  toleration: { term: 'Toleration', def: 'A setting in a pod that lets it run on a node with a matching taint. It allows the node; it does not pull the pod there.' },
  'topology-spread': { term: 'Topology spread constraint', def: 'A pod rule that asks the scheduler to spread matching pods evenly across zones, nodes or other groups.' },
  gitops: { term: 'GitOps', def: 'Running systems from a desired state kept in Git: agents pull it automatically and keep the real system matching it.' },
  reconcile: { term: 'Reconcile', def: 'To compare the real state with the desired state and change things until they match. Controllers do this again and again.' },
  'argo-cd': { term: 'Argo CD', def: 'A GitOps tool for Kubernetes. It runs in the cluster, compares the live state with the state in Git, and syncs them.' },
  'flux-cd': { term: 'Flux', def: 'A GitOps toolkit for Kubernetes made of several controllers that fetch desired state from sources such as Git and apply it on an interval.' },
};
