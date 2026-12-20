// Glossary terms added by the ct advanced lessons (part a). Same format as js/glossary.js.
export default {
  ingress: { term: 'Ingress', def: 'A Kubernetes object with rules that send outside HTTP and HTTPS traffic to Services inside the cluster, by host name and path.', eg: 'shop.example.com/cart → the cart Service' },
  'ingress-controller': { term: 'Ingress controller', def: 'The program that reads Ingress rules and sets up a proxy or load balancer to carry the traffic. Without one, an Ingress does nothing.' },
  'gateway-api': { term: 'Gateway API', def: 'The newer Kubernetes way to bring traffic into a cluster and route it, split into GatewayClass, Gateway and route objects. It is the recommended successor to Ingress.' },
  httproute: { term: 'HTTPRoute', def: 'A Gateway API object with the rules (host, path, headers) that send HTTP requests from a Gateway to Services. Usually written by app developers.' },
  'persistent-volume': { term: 'PersistentVolume (PV)', def: 'A piece of real storage in a Kubernetes cluster, such as a cloud disk or NFS share. It lives on when the pods that use it are gone.' },
  'persistent-volume-claim': { term: 'PersistentVolumeClaim (PVC)', def: 'A request for storage: how much, and in which access mode. Kubernetes binds it to a matching PersistentVolume.', eg: '10Gi, ReadWriteOnce' },
  'k8s-storage-class': { term: 'StorageClass (Kubernetes)', def: 'A named kind of storage an admin offers in a cluster, such as fast or slow. It says which provisioner makes the disks and with what settings.' },
  'dynamic-provisioning': { term: 'Dynamic provisioning', def: 'Creating storage automatically when a PersistentVolumeClaim asks for it, using a StorageClass, instead of an admin making each volume by hand.' },
  'access-mode': { term: 'Access mode', def: 'How a volume may be mounted: ReadWriteOnce (one node), ReadOnlyMany, ReadWriteMany (many nodes) or ReadWriteOncePod (one pod).' },
  'reclaim-policy': { term: 'Reclaim policy', def: 'What happens to a PersistentVolume when its claim is deleted: Delete removes it and the real storage; Retain keeps it for an admin.' },
  'resource-request': { term: 'Resource request', def: 'The CPU and memory a container books. The scheduler only puts a pod on a node with that much unbooked.', eg: 'cpu: 250m, memory: 64Mi' },
  'resource-limit': { term: 'Resource limit', def: 'The most CPU or memory a container may use. Over the CPU limit it is slowed; over the memory limit it can be killed.' },
  'cpu-throttling': { term: 'CPU throttling', def: 'When the kernel makes a container wait because it has used its share of CPU time. It runs slower but is not stopped.' },
  'qos-class': { term: 'QoS class', def: 'A label Kubernetes gives every pod from its requests and limits: Guaranteed, Burstable or BestEffort. It decides who is evicted first when a node runs short.' },
  'pod-eviction': { term: 'Pod eviction', def: 'When the kubelet stops pods on a node that is running short of memory or disk, to protect the node.' },
};
