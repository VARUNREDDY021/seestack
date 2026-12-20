// Glossary terms added by the ct intermediate lessons (part b). Same format as js/glossary.js.
export default {
  'k8s-service': { term: 'Service (Kubernetes)', def: 'A Kubernetes object that gives a changing group of pods one steady name and address, and passes traffic on to them.', eg: 'shop.default.svc.cluster.local' },
  'k8s-label': { term: 'Label (Kubernetes)', def: 'A key and value you stick on a Kubernetes object to describe it. Many objects can share the same label.', eg: 'app: shop' },
  'label-selector': { term: 'Label selector', def: 'A rule that picks Kubernetes objects by their labels, such as “every pod with app=shop”.', eg: 'kubectl get pods -l app=shop' },
  'cluster-ip': { term: 'ClusterIP', def: 'The default kind of Kubernetes Service: a steady address that only works from inside the cluster.' },
  'node-port': { term: 'NodePort', def: 'A kind of Kubernetes Service that also opens the same port on every node, so traffic from outside can come in.', eg: 'node IP, port 30007' },
  'k8s-namespace': { term: 'Namespace (Kubernetes)', def: 'A named section of a Kubernetes cluster. Names must be unique inside one namespace, but can repeat in another.', eg: 'default, kube-system' },
  configmap: { term: 'ConfigMap', def: 'A Kubernetes object that holds plain, non-secret settings as keys and values, for pods to read.', eg: 'LOG_LEVEL: info' },
  'k8s-secret': { term: 'Secret (Kubernetes)', def: 'A Kubernetes object for small pieces of sensitive data, like a password or token. By default it is only base64-encoded, not encrypted.' },
  base64: { term: 'Base64', def: 'A way of writing any data using only letters, digits, + and / (with = as padding). Anyone can turn it back: it hides nothing.', eg: 'admin → YWRtaW4=' },
  'encryption-at-rest': { term: 'Encryption at rest', def: 'Scrambling data while it sits in storage, so someone who copies the disk or database cannot read it without the key.' },
  kubectl: { term: 'kubectl', def: 'The command-line tool for talking to a Kubernetes cluster: create, look at, change and delete things.', eg: 'kubectl get pods' },
  manifest: { term: 'Manifest', def: 'A file, usually YAML, that describes a Kubernetes object you want: its kind, name and settings.' },
  'desired-state': { term: 'Desired state', def: 'What you told Kubernetes you want, written in an object’s spec. Kubernetes keeps working to make reality match it.' },
  declarative: { term: 'Declarative', def: 'Describing the result you want and letting the system work out the steps.', eg: 'kubectl apply -f app.yaml' },
  imperative: { term: 'Imperative', def: 'Giving step-by-step commands that each do one action right now.', eg: 'kubectl create deployment nginx --image nginx' },
};
