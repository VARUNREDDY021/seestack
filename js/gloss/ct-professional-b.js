// Glossary terms added by the ct professional lessons (part b). Same format as js/glossary.js.
export default {
  'software-supply-chain': { term: 'Software supply chain', def: 'Every step and ingredient between your source code and the running app: libraries, the build, the registry and the deploy.' },
  sbom: { term: 'SBOM (software bill of materials)', def: 'A list of every component and version inside a piece of software, like an ingredients label.' },
  cve: { term: 'CVE', def: 'Common Vulnerabilities and Exposures: a public list of known security flaws. Each entry has its own ID, a description and at least one public reference.' },
  sigstore: { term: 'Sigstore', def: 'An open-source project for signing and verifying software with short-lived, identity-based credentials instead of long-lived keys.' },
  cosign: { term: 'Cosign', def: 'Sigstore’s command-line tool for signing container images and other artifacts, and for verifying those signatures.', eg: 'cosign verify <image>' },
  'transparency-log': { term: 'Transparency log', def: 'A public, append-only record of events (such as signatures) that anyone can check but nobody can quietly edit. Sigstore’s is called Rekor.' },
  'admission-controller': { term: 'Admission controller', def: 'Code in the Kubernetes API server that checks (and can change or reject) a request after login checks but before the object is stored.' },
  'pod-security-standards': { term: 'Pod Security Standards', def: 'Three built-in Kubernetes security levels for pods: privileged, baseline and restricted. Restricted is the strictest.' },
  'idle-capacity': { term: 'Idle capacity', def: 'Node capacity you pay for that no workload has requested or used. Cluster cost minus workload cost.' },
  'bin-packing': { term: 'Bin packing', def: 'Fitting pods onto as few nodes as possible so fewer nodes sit half empty.' },
  showback: { term: 'Showback', def: 'Reporting to each team what its usage costs, without actually charging them. Chargeback is when they are billed.' },
  opencost: { term: 'OpenCost', def: 'A vendor-neutral, open-source CNCF project that measures and splits up Kubernetes and cloud costs.' },
  cncf: { term: 'CNCF', def: 'Cloud Native Computing Foundation: part of the Linux Foundation, home of Kubernetes and many related open-source projects.' },
  'vertical-pod-autoscaler': { term: 'Vertical Pod Autoscaler (VPA)', def: 'A Kubernetes add-on that watches real CPU and memory use and recommends, or sets, better requests for pods.' },
  kubeconfig: { term: 'kubeconfig', def: 'A file that tells kubectl which clusters exist, how to log in, and which cluster–user pairs (contexts) you can switch between.' },
  'managed-kubernetes': { term: 'Managed Kubernetes', def: 'A cloud service, such as EKS, GKE or AKS, that runs the Kubernetes control plane for you.' },
};
