// Glossary terms added by the ct advanced lessons (part b). Same format as js/glossary.js.
export default {
  workload: { term: 'Workload', def: 'An app running on Kubernetes, and the object that manages its pods: a Deployment, StatefulSet, DaemonSet, Job or CronJob.' },
  statefulset: { term: 'StatefulSet', def: 'Runs pods that each keep a fixed name (web-0, web-1…) and their own disk, and starts them in order.', eg: 'A three-member database.' },
  daemonset: { term: 'DaemonSet', def: 'Makes sure every node (or every chosen node) runs one copy of a pod. New nodes get a copy too.', eg: 'A log collector on every node.' },
  'k8s-job': { term: 'Job (Kubernetes)', def: 'Runs one or more pods until a task finishes successfully, then stops. It retries failed pods up to a limit.' },
  cronjob: { term: 'CronJob', def: 'Creates a new Kubernetes Job on a repeating schedule written in cron format.', eg: '0 3 * * 1 = Mondays at 3 AM.' },
  helm: { term: 'Helm', def: 'The package manager for Kubernetes. It installs, upgrades and rolls back apps packed as charts.' },
  'helm-chart': { term: 'Helm chart', def: 'A Helm package: a folder of YAML templates plus default values that together describe an app.' },
  'helm-values': { term: 'Values (Helm)', def: 'The settings that fill the blanks in a chart’s templates. Defaults live in values.yaml; you override them with -f or --set.' },
  'helm-release': { term: 'Release (Helm)', def: 'One installed copy of a chart, with its own name. Each install, upgrade or rollback adds a numbered revision.' },
  cni: { term: 'CNI (Container Network Interface)', def: 'A standard way for container runtimes to call network plugins that connect containers to a network and give them addresses.' },
  'network-policy': { term: 'NetworkPolicy', def: 'A Kubernetes object that lists which traffic may reach (or leave) the pods it selects. Pods no policy selects stay open.' },
  rbac: { term: 'RBAC', def: 'Role-based access control. In Kubernetes, Roles list allowed actions and bindings give them to users, groups or service accounts.' },
  'k8s-role': { term: 'Role (Kubernetes)', def: 'A list of allowed verbs on resources inside one namespace. A ClusterRole is the same idea for the whole cluster.', eg: 'pod-reader: get, watch, list pods' },
  'role-binding': { term: 'RoleBinding', def: 'Gives a Role or ClusterRole to users, groups or service accounts inside one namespace. A ClusterRoleBinding does it cluster-wide.' },
  'service-account': { term: 'Service account', def: 'A non-human identity in Kubernetes, used by pods and automation to talk to the API server.', eg: 'Each namespace has one called default.' },
  'pod-security-standards': { term: 'Pod Security Standards', def: 'Three Kubernetes safety levels for pods: Privileged (no limits), Baseline (blocks known escapes) and Restricted (hardened).' },
};
