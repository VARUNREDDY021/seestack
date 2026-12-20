// Catalogue: topic → levels → chapters → lessons.
// A lesson listed here with `ready: true` must have a module in js/lessons/<id>.js

export const TOPICS = [
  {
    id: 'cloud',
    title: 'Cloud & AWS',
    blurb: 'From “what is a server?” to designing real AWS systems.',
    color: '#4D7CFE',
    tint: '#E4ECFF',
    live: true,
    levels: [
      {
        id: 'beginner',
        title: 'Beginner',
        subtitle: 'Cloud from zero',
        intro: 'No experience needed. We start with what a server is, see why companies moved to the cloud, and finish with a guided tour of AWS.',
        chapters: [
          {
            title: 'The machines behind everything', sub: 'Servers and the internet', color: '#FF6F59',
            lessons: [
              { id: 'what-is-a-server', title: 'What is a server?', mins: 4, icon: '🖥️', ready: true },
              { id: 'how-computers-talk', title: 'How computers talk', mins: 5, icon: '📡', ready: true },
            ],
          },
          {
            title: 'The old way: on-premises', sub: 'Owning your own servers', color: '#FFC23D',
            lessons: [
              { id: 'on-premises', title: 'Running your own servers', mins: 5, icon: '🏢', ready: true },
              { id: 'capacity-game', title: 'The capacity guessing game', mins: 4, icon: '🎯', ready: true },
            ],
          },
          {
            title: 'How we got to the cloud', sub: '60 years in 5 minutes', color: '#8B6CFF',
            lessons: [
              { id: 'cloud-timeline', title: 'From mainframes to the cloud', mins: 6, icon: '⏳', ready: true },
              { id: 'virtualization', title: 'Virtualization: one machine, many computers', mins: 5, icon: '🪆', ready: true },
            ],
          },
          {
            title: 'What “cloud” really means', sub: 'The official definition, made visual', color: '#1FBF9A',
            lessons: [
              { id: 'what-is-cloud', title: 'Cloud computing, defined', mins: 6, icon: '☁️', ready: true },
              { id: 'service-models', title: 'IaaS, PaaS and SaaS', mins: 6, icon: '🍕', ready: true },
              { id: 'deployment-models', title: 'Public, private and hybrid', mins: 5, icon: '🏘️', ready: true },
              { id: 'why-cloud', title: 'Why cloud? (and the catches)', mins: 5, icon: '⚖️', ready: true },
            ],
          },
          {
            title: 'Hello, AWS', sub: 'Your first steps in Amazon Web Services', color: '#4D7CFE',
            lessons: [
              { id: 'meet-aws', title: 'Meet AWS', mins: 5, icon: '👋', ready: true },
              { id: 'global-infra', title: 'Regions, AZs and edge locations', mins: 6, icon: '🗺️', ready: true },
              { id: 'shared-responsibility', title: 'Who secures what?', mins: 5, icon: '🛡️', ready: true },
              { id: 'aws-services-tour', title: 'A tour of the core services', mins: 6, icon: '🧭', ready: true },
            ],
          },
        ],
      },
      {
        id: 'intermediate',
        title: 'Intermediate',
        subtitle: 'Build on AWS',
        intro: 'The services almost every AWS project uses, one at a time: what each does, how it fits with the others, and what it costs.',
        chapters: [
          {
            title: 'Who can do what', sub: 'Identity and permissions', color: '#FF6F59',
            lessons: [
              { id: 'iam-basics', title: 'IAM: users, groups and policies', mins: 6, icon: '🪪', ready: true },
              { id: 'iam-roles', title: 'Roles: the temporary badge', mins: 5, icon: '🎫', ready: true },
            ],
          },
          {
            title: 'Virtual servers', sub: 'EC2 from launch to bill', color: '#FFC23D',
            lessons: [
              { id: 'ec2-launch', title: 'EC2: your server in minutes', mins: 6, icon: '🖥️', ready: true },
              { id: 'ec2-pricing', title: 'Four ways to pay for EC2', mins: 6, icon: '💸', ready: true },
            ],
          },
          {
            title: 'Storage', sub: 'S3, EBS and EFS', color: '#1FBF9A',
            lessons: [
              { id: 's3-deep', title: 'S3 in depth', mins: 6, icon: '🪣', ready: true },
              { id: 'ebs-efs', title: 'Disks and shared drives', mins: 6, icon: '💽', ready: true },
            ],
          },
          {
            title: 'Your private network', sub: 'VPC, subnets and firewalls', color: '#8B6CFF',
            lessons: [
              { id: 'vpc-basics', title: 'VPC: your own piece of cloud', mins: 7, icon: '🏘️', ready: true },
              { id: 'vpc-security', title: 'Security groups and NACLs', mins: 6, icon: '🧱', ready: true },
            ],
          },
          {
            title: 'Databases', sub: 'RDS and DynamoDB', color: '#FF7BAC',
            lessons: [
              { id: 'rds', title: 'RDS: databases without the chores', mins: 6, icon: '🗄️', ready: true },
              { id: 'dynamodb', title: 'DynamoDB: fast at any size', mins: 6, icon: '⚡', ready: true },
            ],
          },
          {
            title: 'Handling any crowd', sub: 'Balance, scale, deliver', color: '#4D7CFE',
            lessons: [
              { id: 'load-balancers', title: 'Load balancers', mins: 5, icon: '⚖️', ready: true },
              { id: 'auto-scaling', title: 'Auto Scaling', mins: 6, icon: '📈', ready: true },
              { id: 'route53-cloudfront', title: 'Route 53 and CloudFront', mins: 6, icon: '🌐', ready: true },
            ],
          },
          {
            title: 'Keeping watch', sub: 'Health and money', color: '#FF6F59',
            lessons: [
              { id: 'cloudwatch', title: 'CloudWatch: eyes on your system', mins: 6, icon: '👀', ready: true },
              { id: 'aws-bill', title: 'Understanding your AWS bill', mins: 7, icon: '🧾', ready: true },
            ],
          },
        ],
      },
      {
        id: 'advanced',
        title: 'Advanced',
        subtitle: 'Modern cloud apps',
        intro: 'How modern teams build: apps without servers, containers, automatic releases, stronger security, and systems that survive a bad day.',
        chapters: [
          {
            title: 'Apps without servers', sub: 'Lambda and friends', color: '#FFC23D',
            lessons: [
              { id: 'lambda', title: 'Lambda: code without servers', mins: 7, icon: '⚡', ready: true },
              { id: 'api-gateway', title: 'API Gateway: the front desk', mins: 6, icon: '🛎️', ready: true },
              { id: 'step-functions', title: 'Step Functions: the recipe', mins: 6, icon: '🪜', ready: true },
            ],
          },
          {
            title: 'Containers', sub: 'Docker, ECS, EKS, Fargate', color: '#4D7CFE',
            lessons: [
              { id: 'containers-101', title: 'Containers: runs the same anywhere', mins: 7, icon: '📦', ready: true },
              { id: 'ecs-fargate', title: 'ECS, EKS and Fargate', mins: 7, icon: '🚢', ready: true },
            ],
          },
          {
            title: 'Passing messages', sub: 'Queues and events', color: '#FF7BAC',
            lessons: [
              { id: 'sqs', title: 'SQS: the waiting line', mins: 7, icon: '📬', ready: true },
              { id: 'sns-eventbridge', title: 'SNS and EventBridge: spread the news', mins: 7, icon: '📣', ready: true },
            ],
          },
          {
            title: 'Automate everything', sub: 'Code, pipelines, safe releases', color: '#1FBF9A',
            lessons: [
              { id: 'iac', title: 'Infrastructure as code', mins: 7, icon: '📜', ready: true },
              { id: 'cicd', title: 'CI/CD: from laptop to live', mins: 6, icon: '🏭', ready: true },
              { id: 'deploy-strategies', title: 'Going live safely', mins: 6, icon: '🐤', ready: true },
            ],
          },
          {
            title: 'Stronger security', sub: 'Keys, guards and cameras', color: '#FF6F59',
            lessons: [
              { id: 'kms-secrets', title: 'KMS and Secrets Manager', mins: 7, icon: '🔑', ready: true },
              { id: 'waf-shield', title: 'WAF and Shield: stopping bad traffic', mins: 7, icon: '🛡️', ready: true },
              { id: 'guardduty', title: 'GuardDuty: spotting trouble', mins: 6, icon: '🕵️', ready: true },
            ],
          },
          {
            title: 'When things go wrong', sub: 'Stay open, recover fast', color: '#8B6CFF',
            lessons: [
              { id: 'high-availability', title: 'High availability: always open', mins: 8, icon: '✈️', ready: true },
              { id: 'disaster-recovery', title: 'Disaster recovery', mins: 8, icon: '🛟', ready: true },
            ],
          },
        ],
      },
      {
        id: 'professional', title: 'Professional', subtitle: 'Architect at scale',
        intro: 'How large organisations design, secure, connect and pay for their cloud. Then you design real systems yourself.',
        chapters: [
          {
            title: 'Think like an architect', sub: 'Good choices, quick answers', color: '#4D7CFE',
            lessons: [
              { id: 'well-architected', title: 'Six pillars of good design', mins: 7, icon: '🏛️', ready: true },
              { id: 'caching', title: 'Caching: don’t ask twice', mins: 7, icon: '🧠', ready: true },
            ],
          },
          {
            title: 'One company, many accounts', sub: 'Walls, rules and one login', color: '#FF6F59',
            lessons: [
              { id: 'organizations', title: 'One company, many accounts', mins: 7, icon: '🌳', ready: true },
              { id: 'landing-zone', title: 'Landing zones: a safe start', mins: 7, icon: '🛬', ready: true },
            ],
          },
          {
            title: 'Connecting networks', sub: 'Bridges, tunnels and cables', color: '#1FBF9A',
            lessons: [
              { id: 'connecting-vpcs', title: 'Connecting many networks', mins: 7, icon: '🌉', ready: true },
              { id: 'hybrid-network', title: 'Joining your building to AWS', mins: 7, icon: '🔌', ready: true },
            ],
          },
          {
            title: 'Moving to the cloud', sub: 'Plans, servers and data', color: '#FFC23D',
            lessons: [
              { id: 'migration-7rs', title: 'Moving house: the 7 Rs', mins: 8, icon: '🚚', ready: true },
              { id: 'moving-data', title: 'Moving servers and data', mins: 7, icon: '📦', ready: true },
            ],
          },
          {
            title: 'Data at scale', sub: 'Lakes and rivers', color: '#8B6CFF',
            lessons: [
              { id: 'data-lake', title: 'Data lakes: ask big questions', mins: 7, icon: '🏞️', ready: true },
              { id: 'streaming-data', title: 'Streaming data: answers right now', mins: 7, icon: '🌊', ready: true },
            ],
          },
          {
            title: 'Spending wisely', sub: 'When the bill is big', color: '#FF7BAC',
            lessons: [
              { id: 'cost-at-scale', title: 'Cutting big bills', mins: 8, icon: '✂️', ready: true },
            ],
          },
          {
            title: 'Real designs', sub: 'Put it all together', color: '#4D7CFE',
            lessons: [
              { id: 'case-shop', title: 'Real design: the big sale', mins: 8, icon: '🛍️', ready: true },
              { id: 'case-video', title: 'Real design: a video app', mins: 8, icon: '🎬', ready: true },
              { id: 'global-apps', title: 'One app, the whole world', mins: 8, icon: '🌍', ready: true },
              { id: 'cert-paths', title: 'Certificates and your next step', mins: 7, icon: '🎓', ready: true },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'networking',
    title: "Networking",
    blurb: "How data really moves: IP, DNS, TCP, HTTP and the whole internet.",
    color: '#FF6F59',
    tint: '#FFE3DD',
    live: false,
    levels: [
      {
        id: 'beginner', title: "Beginner", subtitle: "Networks from zero",
        intro: "No experience needed. What a network is, how devices find each other, and what really happens when you open a website.",
        chapters: [
          {
            title: "What a network is", sub: "Connecting things together", color: '#FF6F59',
            lessons: [
              { id: "net-what-is", title: "What is a network?", mins: 5, icon: "🕸️", ready: false },
              { id: "net-lan-wan", title: "Home, office and the internet", mins: 5, icon: "🏠", ready: false },
            ],
          },
          {
            title: "Addresses", sub: "Every device needs one", color: '#FFC23D',
            lessons: [
              { id: "net-ip", title: "IP addresses", mins: 6, icon: "🔢", ready: false },
              { id: "net-mac-switch", title: "MAC addresses and switches", mins: 5, icon: "🔌", ready: false },
            ],
          },
          {
            title: "Finding the way", sub: "Routers and names", color: '#1FBF9A',
            lessons: [
              { id: "net-routers", title: "Routers: the post office", mins: 5, icon: "📮", ready: false },
              { id: "net-dns", title: "DNS: the phone book", mins: 6, icon: "📖", ready: false },
              { id: "net-ports", title: "Ports: doors on a computer", mins: 5, icon: "🚪", ready: false },
            ],
          },
          {
            title: "The web", sub: "From link to page", color: '#8B6CFF',
            lessons: [
              { id: "net-wifi-cables", title: "Wi-Fi, cables and fibre", mins: 5, icon: "📶", ready: false },
              { id: "net-open-website", title: "What happens when you open a website", mins: 7, icon: "🌐", ready: false },
            ],
          },
        ],
      },
      {
        id: 'intermediate', title: "Intermediate", subtitle: "How the internet really works",
        intro: "The rules underneath everything: layers, TCP and UDP, subnets, NAT, DHCP, IPv6 and the padlock in your browser.",
        chapters: [
          {
            title: "Layers", sub: "Who does what", color: '#FF6F59',
            lessons: [
              { id: "net-layers", title: "The layer cake: OSI and TCP/IP", mins: 7, icon: "🍰", ready: false },
            ],
          },
          {
            title: "Delivery", sub: "Reliable or fast", color: '#FFC23D',
            lessons: [
              { id: "net-tcp", title: "TCP: the careful courier", mins: 7, icon: "🤝", ready: false },
              { id: "net-udp", title: "UDP: fast and loose", mins: 5, icon: "💨", ready: false },
            ],
          },
          {
            title: "Address plans", sub: "Splitting and sharing addresses", color: '#1FBF9A',
            lessons: [
              { id: "net-subnets", title: "Subnets and CIDR", mins: 8, icon: "✂️", ready: false },
              { id: "net-nat", title: "NAT: many devices, one address", mins: 6, icon: "🎭", ready: false },
              { id: "net-dhcp", title: "DHCP: addresses on arrival", mins: 5, icon: "🎟️", ready: false },
              { id: "net-ipv6", title: "IPv6: never run out", mins: 6, icon: "♾️", ready: false },
            ],
          },
          {
            title: "Safe and named", sub: "Padlocks and lookups", color: '#8B6CFF',
            lessons: [
              { id: "net-https", title: "HTTPS and TLS: the padlock", mins: 7, icon: "🔒", ready: false },
              { id: "net-dns-deep", title: "DNS in depth", mins: 7, icon: "🧭", ready: false },
            ],
          },
        ],
      },
      {
        id: 'advanced', title: "Advanced", subtitle: "Fast, safe, global networks",
        intro: "How networks scale and stay safe: BGP, CDNs, VLANs, firewalls, VPNs, load balancing, modern HTTP and real troubleshooting.",
        chapters: [
          {
            title: "The global internet", sub: "How networks find each other", color: '#FF6F59',
            lessons: [
              { id: "net-bgp", title: "BGP: the internet’s map", mins: 8, icon: "🗺️", ready: false },
              { id: "net-cdn", title: "CDNs: copies near you", mins: 6, icon: "📍", ready: false },
            ],
          },
          {
            title: "Inside a company", sub: "Split, guard and tunnel", color: '#FFC23D',
            lessons: [
              { id: "net-vlan", title: "VLANs: many networks, one switch", mins: 6, icon: "🧩", ready: false },
              { id: "net-firewalls", title: "Firewalls", mins: 7, icon: "🧱", ready: false },
              { id: "net-vpn", title: "VPNs: private tunnels", mins: 6, icon: "🚇", ready: false },
            ],
          },
          {
            title: "Speed", sub: "Fast and smooth", color: '#1FBF9A',
            lessons: [
              { id: "net-load-balancing", title: "Load balancing: layer 4 and 7", mins: 7, icon: "⚖️", ready: false },
              { id: "net-http-versions", title: "HTTP/1.1, HTTP/2 and HTTP/3", mins: 7, icon: "🚀", ready: false },
              { id: "net-latency", title: "Latency, bandwidth, throughput", mins: 6, icon: "⏱️", ready: false },
            ],
          },
          {
            title: "Fixing things", sub: "Tools of the trade", color: '#8B6CFF',
            lessons: [
              { id: "net-troubleshoot", title: "Troubleshooting: ping, traceroute, dig", mins: 8, icon: "🩺", ready: false },
            ],
          },
        ],
      },
      {
        id: 'professional', title: "Professional", subtitle: "Design and defend networks",
        intro: "How professionals design, defend and watch big networks, then design one yourself.",
        chapters: [
          {
            title: "Defend", sub: "When traffic attacks", color: '#FF6F59',
            lessons: [
              { id: "net-ddos", title: "DDoS: flood defence", mins: 7, icon: "🌊", ready: false },
              { id: "net-zero-trust", title: "Zero trust: never assume", mins: 7, icon: "🕵️", ready: false },
            ],
          },
          {
            title: "Modern networks", sub: "Software in charge", color: '#FFC23D',
            lessons: [
              { id: "net-sdn", title: "Software-defined networking", mins: 7, icon: "🎛️", ready: false },
              { id: "net-anycast", title: "Anycast: one address, many places", mins: 6, icon: "📡", ready: false },
              { id: "net-datacenter", title: "Data centre networks", mins: 7, icon: "🏗️", ready: false },
            ],
          },
          {
            title: "Deep TCP", sub: "Sharing the road", color: '#1FBF9A',
            lessons: [
              { id: "net-congestion", title: "Congestion control", mins: 8, icon: "🚦", ready: false },
              { id: "net-packet-capture", title: "Seeing packets: capture and Wireshark", mins: 7, icon: "🔬", ready: false },
            ],
          },
          {
            title: "Put it together", sub: "Real designs", color: '#8B6CFF',
            lessons: [
              { id: "net-design-office", title: "Design a company network", mins: 8, icon: "🏢", ready: false },
              { id: "net-careers", title: "Certifications and next steps", mins: 6, icon: "🎓", ready: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'linux',
    title: "Linux & the terminal",
    blurb: "Files, processes, permissions, the shell and how servers really run.",
    color: '#1B1F3B',
    tint: '#E6E7F0',
    live: false,
    levels: [
      {
        id: 'beginner', title: "Beginner", subtitle: "Your first terminal",
        intro: "No experience needed. Meet Linux, open a terminal, move around files and learn who is allowed to do what.",
        chapters: [
          {
            title: "Meet Linux", sub: "The system behind the internet", color: '#FF6F59',
            lessons: [
              { id: "lx-what-is", title: "What is Linux?", mins: 5, icon: "🐧", ready: false },
              { id: "lx-terminal", title: "Meet the terminal", mins: 5, icon: "⌨️", ready: false },
            ],
          },
          {
            title: "Files and folders", sub: "The big tree", color: '#FFC23D',
            lessons: [
              { id: "lx-file-tree", title: "Everything is in one tree", mins: 6, icon: "🌳", ready: false },
              { id: "lx-navigate", title: "Moving around: pwd, ls, cd", mins: 6, icon: "🧭", ready: false },
              { id: "lx-file-cmds", title: "Make, copy, move, delete", mins: 6, icon: "📁", ready: false },
              { id: "lx-read-files", title: "Reading files", mins: 5, icon: "📄", ready: false },
            ],
          },
          {
            title: "Who can do what", sub: "Users and permissions", color: '#1FBF9A',
            lessons: [
              { id: "lx-permissions", title: "Read, write, run", mins: 7, icon: "🔐", ready: false },
              { id: "lx-sudo", title: "Users, root and sudo", mins: 5, icon: "👑", ready: false },
            ],
          },
          {
            title: "Getting software", sub: "Package managers", color: '#8B6CFF',
            lessons: [
              { id: "lx-packages", title: "Installing software", mins: 5, icon: "📦", ready: false },
            ],
          },
        ],
      },
      {
        id: 'intermediate', title: "Intermediate", subtitle: "Real terminal skills",
        intro: "The skills people use every day: pipes, searching, processes, editors, variables, scripts, SSH and network commands.",
        chapters: [
          {
            title: "Power moves", sub: "Join small tools", color: '#FF6F59',
            lessons: [
              { id: "lx-pipes", title: "Pipes and redirection", mins: 7, icon: "🚰", ready: false },
              { id: "lx-grep-find", title: "Finding things: grep and find", mins: 7, icon: "🔍", ready: false },
            ],
          },
          {
            title: "Running programs", sub: "Processes and settings", color: '#FFC23D',
            lessons: [
              { id: "lx-processes", title: "Processes: ps, top, kill", mins: 7, icon: "⚙️", ready: false },
              { id: "lx-env", title: "Environment variables and PATH", mins: 6, icon: "🧾", ready: false },
            ],
          },
          {
            title: "Writing", sub: "Edit and automate", color: '#1FBF9A',
            lessons: [
              { id: "lx-editors", title: "Editing files: nano and vim", mins: 6, icon: "✍️", ready: false },
              { id: "lx-scripts", title: "Your first shell script", mins: 7, icon: "📜", ready: false },
            ],
          },
          {
            title: "Remote and network", sub: "Other machines", color: '#8B6CFF',
            lessons: [
              { id: "lx-ssh", title: "SSH: remote control", mins: 7, icon: "🔑", ready: false },
              { id: "lx-net-cmds", title: "Network commands: ip, ss, curl", mins: 6, icon: "🌐", ready: false },
              { id: "lx-archives", title: "Archives: tar and gzip", mins: 5, icon: "🗜️", ready: false },
            ],
          },
        ],
      },
      {
        id: 'advanced', title: "Advanced", subtitle: "Run a Linux server",
        intro: "How a Linux server boots, runs services, keeps logs, schedules jobs and manages disks and memory.",
        chapters: [
          {
            title: "Start-up", sub: "From power to prompt", color: '#FF6F59',
            lessons: [
              { id: "lx-boot", title: "How Linux boots", mins: 7, icon: "🔋", ready: false },
              { id: "lx-systemd", title: "systemd and services", mins: 7, icon: "🛠️", ready: false },
            ],
          },
          {
            title: "Watching", sub: "Logs and schedules", color: '#FFC23D',
            lessons: [
              { id: "lx-logs", title: "Logs and journalctl", mins: 6, icon: "📓", ready: false },
              { id: "lx-cron", title: "Scheduling jobs: cron and timers", mins: 6, icon: "⏰", ready: false },
            ],
          },
          {
            title: "Storage and memory", sub: "Where data lives", color: '#1FBF9A',
            lessons: [
              { id: "lx-disks", title: "Disks, partitions and mounts", mins: 7, icon: "💽", ready: false },
              { id: "lx-inodes", title: "Filesystems and inodes", mins: 6, icon: "🗂️", ready: false },
              { id: "lx-memory", title: "Memory, swap and the OOM killer", mins: 7, icon: "🧠", ready: false },
            ],
          },
          {
            title: "Scripting", sub: "Serious scripts", color: '#8B6CFF',
            lessons: [
              { id: "lx-bash-pro", title: "Bash: ifs, loops and exit codes", mins: 8, icon: "🔁", ready: false },
              { id: "lx-text-tools", title: "Text tools: sed, awk, sort, cut", mins: 7, icon: "✂️", ready: false },
            ],
          },
        ],
      },
      {
        id: 'professional', title: "Professional", subtitle: "Linux like a pro",
        intro: "The kernel, how containers are built from Linux features, security hardening, performance and real incidents.",
        chapters: [
          {
            title: "Under the hood", sub: "Kernel and isolation", color: '#FF6F59',
            lessons: [
              { id: "lx-kernel", title: "Kernel, system calls and user space", mins: 8, icon: "🧬", ready: false },
              { id: "lx-namespaces", title: "Namespaces and cgroups", mins: 8, icon: "🧱", ready: false },
            ],
          },
          {
            title: "Locking down", sub: "Security", color: '#FFC23D',
            lessons: [
              { id: "lx-hardening", title: "Hardening a server", mins: 7, icon: "🛡️", ready: false },
              { id: "lx-mac-security", title: "SELinux and AppArmor", mins: 7, icon: "🚧", ready: false },
            ],
          },
          {
            title: "Fast and fixed", sub: "Performance and incidents", color: '#1FBF9A',
            lessons: [
              { id: "lx-performance", title: "Finding slowness", mins: 8, icon: "🏎️", ready: false },
              { id: "lx-incident", title: "Real incident: the disk is full", mins: 7, icon: "🚨", ready: false },
            ],
          },
          {
            title: "At scale", sub: "Many machines", color: '#8B6CFF',
            lessons: [
              { id: "lx-ansible", title: "Managing many servers: Ansible", mins: 7, icon: "🤖", ready: false },
              { id: "lx-distros", title: "Distros and long-term support", mins: 6, icon: "🗃️", ready: false },
              { id: "lx-careers", title: "Certifications and next steps", mins: 6, icon: "🎓", ready: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'containers',
    title: "Docker & Kubernetes",
    blurb: "Package apps into containers and run them anywhere, at any size.",
    color: '#1FBF9A',
    tint: '#D8F6EE',
    live: false,
    levels: [
      {
        id: 'beginner', title: "Beginner", subtitle: "Docker from zero",
        intro: "No experience needed. Why containers exist, how images work and how to run a small app with Docker.",
        chapters: [
          {
            title: "Why containers", sub: "“It works on my machine”", color: '#FF6F59',
            lessons: [
              { id: "ct-why", title: "Why containers?", mins: 5, icon: "📦", ready: false },
              { id: "ct-vs-vm", title: "Containers vs virtual machines", mins: 6, icon: "🆚", ready: false },
            ],
          },
          {
            title: "Images", sub: "Recipes and meals", color: '#FFC23D',
            lessons: [
              { id: "ct-images", title: "Images and containers", mins: 6, icon: "🖼️", ready: false },
              { id: "ct-run", title: "docker run: your first container", mins: 6, icon: "▶️", ready: false },
              { id: "ct-dockerfile", title: "Writing a Dockerfile", mins: 7, icon: "📝", ready: false },
              { id: "ct-layers", title: "Layers and the build cache", mins: 6, icon: "🥞", ready: false },
            ],
          },
          {
            title: "Sharing and connecting", sub: "Out into the world", color: '#1FBF9A',
            lessons: [
              { id: "ct-registries", title: "Registries: sharing images", mins: 5, icon: "🏪", ready: false },
              { id: "ct-ports-volumes", title: "Ports and volumes", mins: 6, icon: "🔌", ready: false },
              { id: "ct-compose", title: "Docker Compose: many containers", mins: 7, icon: "🎼", ready: false },
            ],
          },
        ],
      },
      {
        id: 'intermediate', title: "Intermediate", subtitle: "Kubernetes basics",
        intro: "Kubernetes from the ground up: clusters, pods, deployments, services, configuration and health checks.",
        chapters: [
          {
            title: "Why Kubernetes", sub: "The ship’s captain", color: '#FF6F59',
            lessons: [
              { id: "ct-why-k8s", title: "Why Kubernetes?", mins: 6, icon: "☸️", ready: false },
              { id: "ct-cluster", title: "Inside a cluster", mins: 7, icon: "🏙️", ready: false },
            ],
          },
          {
            title: "Running apps", sub: "Pods and deployments", color: '#FFC23D',
            lessons: [
              { id: "ct-pods", title: "Pods", mins: 6, icon: "🫛", ready: false },
              { id: "ct-deployments", title: "Deployments and ReplicaSets", mins: 7, icon: "🔁", ready: false },
              { id: "ct-probes", title: "Health checks: probes", mins: 6, icon: "🩺", ready: false },
            ],
          },
          {
            title: "Connecting and configuring", sub: "Services and settings", color: '#1FBF9A',
            lessons: [
              { id: "ct-services", title: "Services: a steady address", mins: 7, icon: "📞", ready: false },
              { id: "ct-config", title: "ConfigMaps and Secrets", mins: 6, icon: "🗝️", ready: false },
              { id: "ct-namespaces", title: "Namespaces and labels", mins: 6, icon: "🏷️", ready: false },
              { id: "ct-kubectl", title: "kubectl and YAML", mins: 7, icon: "⌨️", ready: false },
            ],
          },
        ],
      },
      {
        id: 'advanced', title: "Advanced", subtitle: "Kubernetes in production",
        intro: "What real clusters need: traffic in, storage, scaling, resources, safe updates, other workload types, Helm, networking and security.",
        chapters: [
          {
            title: "Traffic and storage", sub: "In and kept", color: '#FF6F59',
            lessons: [
              { id: "ct-ingress", title: "Ingress and Gateway API", mins: 7, icon: "🚪", ready: false },
              { id: "ct-storage", title: "Persistent volumes", mins: 7, icon: "💾", ready: false },
            ],
          },
          {
            title: "Size and speed", sub: "Resources and scaling", color: '#FFC23D',
            lessons: [
              { id: "ct-resources", title: "Requests and limits", mins: 7, icon: "📏", ready: false },
              { id: "ct-autoscaling", title: "Autoscaling", mins: 7, icon: "📈", ready: false },
            ],
          },
          {
            title: "Change safely", sub: "Updates and workloads", color: '#1FBF9A',
            lessons: [
              { id: "ct-rollouts", title: "Rolling updates and rollbacks", mins: 6, icon: "🔄", ready: false },
              { id: "ct-workloads", title: "StatefulSets, DaemonSets and Jobs", mins: 7, icon: "🧰", ready: false },
              { id: "ct-helm", title: "Helm: packages for Kubernetes", mins: 6, icon: "⛵", ready: false },
            ],
          },
          {
            title: "Network and security", sub: "Who talks to whom", color: '#8B6CFF',
            lessons: [
              { id: "ct-networking", title: "Pod networking and network policies", mins: 7, icon: "🕸️", ready: false },
              { id: "ct-rbac", title: "RBAC and pod security", mins: 7, icon: "🛡️", ready: false },
            ],
          },
        ],
      },
      {
        id: 'professional', title: "Professional", subtitle: "Platforms at scale",
        intro: "How teams run Kubernetes at scale: operators, GitOps, service mesh, observability, scheduling, supply-chain security and cost.",
        chapters: [
          {
            title: "Extending Kubernetes", sub: "Teach it new tricks", color: '#FF6F59',
            lessons: [
              { id: "ct-operators", title: "Operators and custom resources", mins: 8, icon: "🧑‍🔧", ready: false },
              { id: "ct-scheduling", title: "The scheduler: affinity and taints", mins: 7, icon: "🧲", ready: false },
            ],
          },
          {
            title: "Run it well", sub: "Delivery and visibility", color: '#FFC23D',
            lessons: [
              { id: "ct-gitops", title: "GitOps", mins: 7, icon: "🔃", ready: false },
              { id: "ct-mesh", title: "Service mesh", mins: 7, icon: "🕸️", ready: false },
              { id: "ct-observability", title: "Observability: Prometheus and friends", mins: 7, icon: "📊", ready: false },
            ],
          },
          {
            title: "Safe and affordable", sub: "Trust and money", color: '#1FBF9A',
            lessons: [
              { id: "ct-supply-chain", title: "Image security and supply chain", mins: 7, icon: "🔏", ready: false },
              { id: "ct-cost", title: "Kubernetes cost", mins: 6, icon: "💰", ready: false },
              { id: "ct-multicluster", title: "Many clusters", mins: 6, icon: "🌐", ready: false },
            ],
          },
          {
            title: "Next steps", sub: "Certificates", color: '#8B6CFF',
            lessons: [
              { id: "ct-careers", title: "CKA, CKAD, CKS and next steps", mins: 6, icon: "🎓", ready: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'system-design',
    title: "System design",
    blurb: "How big apps are built: caches, queues, databases and scale.",
    color: '#8B6CFF',
    tint: '#ECE6FF',
    live: false,
    levels: [
      {
        id: 'beginner', title: "Beginner", subtitle: "Building blocks",
        intro: "No experience needed. The pieces every big app is built from, and the numbers that guide every choice.",
        chapters: [
          {
            title: "The basics", sub: "What we are designing", color: '#FF6F59',
            lessons: [
              { id: "sd-what", title: "What is system design?", mins: 5, icon: "🧩", ready: false },
              { id: "sd-client-server", title: "Clients, servers and APIs", mins: 6, icon: "🔗", ready: false },
            ],
          },
          {
            title: "Storing data", sub: "Databases", color: '#FFC23D',
            lessons: [
              { id: "sd-databases", title: "SQL vs NoSQL", mins: 7, icon: "🗄️", ready: false },
            ],
          },
          {
            title: "Growing", sub: "Handling more users", color: '#1FBF9A',
            lessons: [
              { id: "sd-scaling", title: "Scaling up vs scaling out", mins: 6, icon: "📈", ready: false },
              { id: "sd-load-balancer", title: "Load balancers", mins: 5, icon: "⚖️", ready: false },
              { id: "sd-caching", title: "Caching", mins: 6, icon: "⚡", ready: false },
              { id: "sd-cdn", title: "CDNs", mins: 5, icon: "🌍", ready: false },
            ],
          },
          {
            title: "Rules of thumb", sub: "Know your numbers", color: '#8B6CFF',
            lessons: [
              { id: "sd-numbers", title: "Numbers every engineer should know", mins: 6, icon: "🔢", ready: false },
              { id: "sd-estimates", title: "Back-of-the-envelope maths", mins: 6, icon: "🧮", ready: false },
            ],
          },
        ],
      },
      {
        id: 'intermediate', title: "Intermediate", subtitle: "Scaling data",
        intro: "How data grows past one machine: copies, splits, indexes, queues and the trade-offs that come with them.",
        chapters: [
          {
            title: "Copies and splits", sub: "More than one database", color: '#FF6F59',
            lessons: [
              { id: "sd-replication", title: "Replication", mins: 7, icon: "👯", ready: false },
              { id: "sd-sharding", title: "Sharding", mins: 7, icon: "🍕", ready: false },
              { id: "sd-consistent-hashing", title: "Consistent hashing", mins: 7, icon: "⭕", ready: false },
            ],
          },
          {
            title: "Speed", sub: "Find it fast", color: '#FFC23D',
            lessons: [
              { id: "sd-indexes", title: "Database indexes", mins: 6, icon: "📇", ready: false },
            ],
          },
          {
            title: "Working later", sub: "Queues and events", color: '#1FBF9A',
            lessons: [
              { id: "sd-queues", title: "Message queues", mins: 6, icon: "📬", ready: false },
              { id: "sd-pubsub", title: "Publish and subscribe", mins: 6, icon: "📣", ready: false },
            ],
          },
          {
            title: "Protecting", sub: "Limits and trade-offs", color: '#8B6CFF',
            lessons: [
              { id: "sd-rate-limiting", title: "Rate limiting", mins: 6, icon: "🚥", ready: false },
              { id: "sd-cap", title: "The CAP theorem", mins: 7, icon: "🔺", ready: false },
              { id: "sd-microservices", title: "Monolith vs microservices", mins: 7, icon: "🏘️", ready: false },
            ],
          },
        ],
      },
      {
        id: 'advanced', title: "Advanced", subtitle: "Correct and reliable",
        intro: "How systems stay correct and keep running when parts fail.",
        chapters: [
          {
            title: "Being correct", sub: "Consistency and money", color: '#FF6F59',
            lessons: [
              { id: "sd-consistency", title: "Strong vs eventual consistency", mins: 7, icon: "⏳", ready: false },
              { id: "sd-transactions", title: "Transactions and sagas", mins: 8, icon: "🧾", ready: false },
              { id: "sd-idempotency", title: "Idempotency: safe to retry", mins: 6, icon: "🔁", ready: false },
            ],
          },
          {
            title: "Patterns", sub: "Events, search and files", color: '#FFC23D',
            lessons: [
              { id: "sd-event-driven", title: "Event-driven design", mins: 7, icon: "📡", ready: false },
              { id: "sd-search", title: "Search: inverted indexes", mins: 7, icon: "🔎", ready: false },
              { id: "sd-blob-storage", title: "Storing files and media", mins: 6, icon: "🗃️", ready: false },
            ],
          },
          {
            title: "Staying up", sub: "When parts fail", color: '#1FBF9A',
            lessons: [
              { id: "sd-resilience", title: "Timeouts, retries and circuit breakers", mins: 8, icon: "🔌", ready: false },
              { id: "sd-observability", title: "Seeing inside: metrics, logs, traces", mins: 6, icon: "🔭", ready: false },
            ],
          },
          {
            title: "Interviews", sub: "How to approach one", color: '#8B6CFF',
            lessons: [
              { id: "sd-interview", title: "The system design interview", mins: 7, icon: "🎤", ready: false },
            ],
          },
        ],
      },
      {
        id: 'professional', title: "Professional", subtitle: "Real systems",
        intro: "Design real, famous kinds of systems step by step, then learn to weigh trade-offs and write them down.",
        chapters: [
          {
            title: "Classic designs", sub: "Step by step", color: '#FF6F59',
            lessons: [
              { id: "sd-url-shortener", title: "Design a link shortener", mins: 8, icon: "🔗", ready: false },
              { id: "sd-chat", title: "Design a chat app", mins: 8, icon: "💬", ready: false },
              { id: "sd-news-feed", title: "Design a news feed", mins: 8, icon: "📰", ready: false },
            ],
          },
          {
            title: "Heavy traffic", sub: "Media and maps", color: '#FFC23D',
            lessons: [
              { id: "sd-video", title: "Design video streaming", mins: 8, icon: "🎬", ready: false },
              { id: "sd-ride-hailing", title: "Design a ride-hailing app", mins: 8, icon: "🚕", ready: false },
            ],
          },
          {
            title: "Hard problems", sub: "Money and the web", color: '#1FBF9A',
            lessons: [
              { id: "sd-payments", title: "Design a payment system", mins: 8, icon: "💳", ready: false },
              { id: "sd-crawler", title: "Design a web crawler", mins: 7, icon: "🕷️", ready: false },
              { id: "sd-notifications", title: "Design a notification system", mins: 7, icon: "🔔", ready: false },
            ],
          },
          {
            title: "Decisions", sub: "Write it down", color: '#8B6CFF',
            lessons: [
              { id: "sd-tradeoffs", title: "Trade-offs and design docs", mins: 7, icon: "📝", ready: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'devops',
    title: "DevOps & CI/CD",
    blurb: "Ship code safely, many times a day.",
    color: '#FFC23D',
    tint: '#FFF1C9',
    live: false,
    levels: [
      {
        id: 'beginner', title: "Beginner", subtitle: "DevOps from zero",
        intro: "No experience needed. What DevOps is, how Git saves your work, and how code is tested and released automatically.",
        chapters: [
          {
            title: "The idea", sub: "Build and run together", color: '#FF6F59',
            lessons: [
              { id: "do-what", title: "What is DevOps?", mins: 5, icon: "♾️", ready: false },
              { id: "do-small-batches", title: "Small changes, often", mins: 5, icon: "🧱", ready: false },
            ],
          },
          {
            title: "Git", sub: "Save points for code", color: '#FFC23D',
            lessons: [
              { id: "do-git", title: "Git: save points", mins: 6, icon: "💾", ready: false },
              { id: "do-branches", title: "Branches and merging", mins: 6, icon: "🌿", ready: false },
              { id: "do-pull-requests", title: "Pull requests and code review", mins: 6, icon: "👀", ready: false },
            ],
          },
          {
            title: "Automation", sub: "Let robots check", color: '#1FBF9A',
            lessons: [
              { id: "do-ci", title: "Continuous integration", mins: 6, icon: "🔄", ready: false },
              { id: "do-tests", title: "Automated tests", mins: 6, icon: "🧪", ready: false },
              { id: "do-environments", title: "Dev, staging and production", mins: 5, icon: "🏗️", ready: false },
              { id: "do-artifacts", title: "Builds, artifacts and versions", mins: 5, icon: "🏷️", ready: false },
            ],
          },
        ],
      },
      {
        id: 'intermediate', title: "Intermediate", subtitle: "Pipelines and infrastructure",
        intro: "Write pipelines, deliver continuously, describe servers as code, keep secrets safe and watch what runs.",
        chapters: [
          {
            title: "Pipelines", sub: "From push to production", color: '#FF6F59',
            lessons: [
              { id: "do-pipelines", title: "Pipelines as code", mins: 7, icon: "🏭", ready: false },
              { id: "do-cd", title: "Continuous delivery vs deployment", mins: 6, icon: "🚚", ready: false },
              { id: "do-docker-ci", title: "Containers in pipelines", mins: 6, icon: "📦", ready: false },
            ],
          },
          {
            title: "Infrastructure", sub: "Servers as code", color: '#FFC23D',
            lessons: [
              { id: "do-terraform", title: "Infrastructure as code: Terraform", mins: 7, icon: "📜", ready: false },
              { id: "do-config-mgmt", title: "Configuration management", mins: 6, icon: "🔧", ready: false },
              { id: "do-secrets", title: "Secrets in pipelines", mins: 6, icon: "🤫", ready: false },
            ],
          },
          {
            title: "Watching", sub: "Know when it breaks", color: '#1FBF9A',
            lessons: [
              { id: "do-monitoring", title: "Monitoring and alerts", mins: 6, icon: "📟", ready: false },
              { id: "do-logging", title: "Logging", mins: 6, icon: "📓", ready: false },
              { id: "do-feature-flags", title: "Feature flags", mins: 6, icon: "🚩", ready: false },
            ],
          },
        ],
      },
      {
        id: 'advanced', title: "Advanced", subtitle: "Reliable releases",
        intro: "How strong teams release safely and handle bad days: trunk-based work, careful rollouts, SRE, incidents and chaos.",
        chapters: [
          {
            title: "Release safely", sub: "Small and careful", color: '#FF6F59',
            lessons: [
              { id: "do-trunk", title: "Trunk-based development", mins: 6, icon: "🌲", ready: false },
              { id: "do-rollouts", title: "Blue/green and canary releases", mins: 7, icon: "🐤", ready: false },
              { id: "do-gitops", title: "GitOps", mins: 6, icon: "🔃", ready: false },
            ],
          },
          {
            title: "Reliability", sub: "Promises and budgets", color: '#FFC23D',
            lessons: [
              { id: "do-sre", title: "SRE: SLIs, SLOs, error budgets", mins: 8, icon: "🎯", ready: false },
              { id: "do-dora", title: "Measuring delivery: DORA metrics", mins: 6, icon: "📏", ready: false },
            ],
          },
          {
            title: "Bad days", sub: "Incidents", color: '#1FBF9A',
            lessons: [
              { id: "do-incidents", title: "On-call and incident response", mins: 7, icon: "🚨", ready: false },
              { id: "do-postmortems", title: "Blameless postmortems", mins: 6, icon: "🔍", ready: false },
              { id: "do-chaos", title: "Chaos engineering", mins: 6, icon: "🐒", ready: false },
            ],
          },
          {
            title: "Security", sub: "Shift left", color: '#8B6CFF',
            lessons: [
              { id: "do-devsecops", title: "DevSecOps", mins: 7, icon: "🛡️", ready: false },
            ],
          },
        ],
      },
      {
        id: 'professional', title: "Professional", subtitle: "DevOps at scale",
        intro: "How large organisations run delivery: platforms, observability, supply-chain security, fast builds, cost and teams.",
        chapters: [
          {
            title: "Platforms", sub: "Paved roads", color: '#FF6F59',
            lessons: [
              { id: "do-platform", title: "Platform engineering", mins: 7, icon: "🛣️", ready: false },
              { id: "do-team-topologies", title: "Team shapes", mins: 6, icon: "👥", ready: false },
            ],
          },
          {
            title: "Seeing everything", sub: "Signals", color: '#FFC23D',
            lessons: [
              { id: "do-observability", title: "Observability: metrics, logs, traces", mins: 7, icon: "🔭", ready: false },
            ],
          },
          {
            title: "Trust and speed", sub: "Supply chain and builds", color: '#1FBF9A',
            lessons: [
              { id: "do-supply-chain", title: "Software supply chain security", mins: 8, icon: "⛓️", ready: false },
              { id: "do-fast-builds", title: "Fast builds and monorepos", mins: 7, icon: "⚡", ready: false },
            ],
          },
          {
            title: "Money and recovery", sub: "Cost and drills", color: '#8B6CFF',
            lessons: [
              { id: "do-finops", title: "FinOps: cloud cost as a team", mins: 6, icon: "💸", ready: false },
              { id: "do-dr-drills", title: "Practising recovery", mins: 6, icon: "🛟", ready: false },
            ],
          },
          {
            title: "Put it together", sub: "Case study", color: '#4D7CFE',
            lessons: [
              { id: "do-case", title: "Case: monthly to daily releases", mins: 8, icon: "📅", ready: false },
              { id: "do-careers", title: "Certifications and next steps", mins: 6, icon: "🎓", ready: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: "AI basics",
    blurb: "What AI models are, how they learn, and how to build with them.",
    color: '#FF7BAC',
    tint: '#FFE4EF',
    live: false,
    levels: [
      {
        id: 'beginner', title: "Beginner", subtitle: "AI from zero",
        intro: "No experience or maths needed. What AI is, how machines learn from examples, and what chatbots really do.",
        chapters: [
          {
            title: "What AI is", sub: "Clever, not magic", color: '#FF6F59',
            lessons: [
              { id: "ai-what", title: "What is AI?", mins: 5, icon: "🤖", ready: false },
              { id: "ai-ml", title: "Machine learning: learning from examples", mins: 6, icon: "📚", ready: false },
            ],
          },
          {
            title: "How machines learn", sub: "Data and practice", color: '#FFC23D',
            lessons: [
              { id: "ai-data", title: "Data: the fuel", mins: 5, icon: "⛽", ready: false },
              { id: "ai-training", title: "Training: guess, check, adjust", mins: 6, icon: "🎯", ready: false },
              { id: "ai-learning-types", title: "Three ways to learn", mins: 6, icon: "🧭", ready: false },
            ],
          },
          {
            title: "Brains of silicon", sub: "Neural networks", color: '#1FBF9A',
            lessons: [
              { id: "ai-neural", title: "Neural networks", mins: 7, icon: "🧠", ready: false },
            ],
          },
          {
            title: "Chatbots", sub: "Language models", color: '#8B6CFF',
            lessons: [
              { id: "ai-llm", title: "What is a large language model?", mins: 7, icon: "💬", ready: false },
              { id: "ai-prompting", title: "Talking to AI: prompts", mins: 6, icon: "✍️", ready: false },
              { id: "ai-limits", title: "What AI gets wrong", mins: 6, icon: "⚠️", ready: false },
            ],
          },
        ],
      },
      {
        id: 'intermediate', title: "Intermediate", subtitle: "How models work",
        intro: "A look inside: tokens, embeddings, gradient descent, overfitting, measuring models, vision, transformers and generation.",
        chapters: [
          {
            title: "Words as numbers", sub: "Tokens and meaning", color: '#FF6F59',
            lessons: [
              { id: "ai-tokens", title: "Tokens", mins: 6, icon: "🔤", ready: false },
              { id: "ai-embeddings", title: "Embeddings: meaning as numbers", mins: 7, icon: "📍", ready: false },
            ],
          },
          {
            title: "Learning, closer up", sub: "Downhill and fair tests", color: '#FFC23D',
            lessons: [
              { id: "ai-gradient", title: "Gradient descent", mins: 7, icon: "⛰️", ready: false },
              { id: "ai-overfitting", title: "Overfitting", mins: 6, icon: "🎓", ready: false },
              { id: "ai-metrics", title: "Measuring a model", mins: 7, icon: "📐", ready: false },
            ],
          },
          {
            title: "Seeing and reading", sub: "Model types", color: '#1FBF9A',
            lessons: [
              { id: "ai-vision", title: "How computers see", mins: 7, icon: "👁️", ready: false },
              { id: "ai-transformers", title: "Attention and transformers", mins: 8, icon: "🔦", ready: false },
            ],
          },
          {
            title: "Making things", sub: "Generation", color: '#8B6CFF',
            lessons: [
              { id: "ai-generation", title: "How text is generated", mins: 7, icon: "🎲", ready: false },
              { id: "ai-image-gen", title: "How images are generated", mins: 7, icon: "🎨", ready: false },
            ],
          },
        ],
      },
      {
        id: 'advanced', title: "Advanced", subtitle: "Building with AI",
        intro: "How modern models are trained and how apps use them: fine-tuning, alignment, retrieval, agents, context and cost.",
        chapters: [
          {
            title: "Training big models", sub: "From raw to helpful", color: '#FF6F59',
            lessons: [
              { id: "ai-pretraining", title: "Pre-training and fine-tuning", mins: 7, icon: "🏋️", ready: false },
              { id: "ai-alignment", title: "Feedback and alignment", mins: 7, icon: "🧭", ready: false },
            ],
          },
          {
            title: "Giving models knowledge", sub: "Retrieval", color: '#FFC23D',
            lessons: [
              { id: "ai-rag", title: "RAG: look it up first", mins: 7, icon: "📚", ready: false },
              { id: "ai-vector-db", title: "Vector databases", mins: 6, icon: "🧲", ready: false },
              { id: "ai-context", title: "Context windows", mins: 6, icon: "🪟", ready: false },
            ],
          },
          {
            title: "Taking action", sub: "Tools and agents", color: '#1FBF9A',
            lessons: [
              { id: "ai-agents", title: "Agents and tools", mins: 7, icon: "🛠️", ready: false },
              { id: "ai-multimodal", title: "Multimodal models", mins: 6, icon: "🖼️", ready: false },
            ],
          },
          {
            title: "Quality and cost", sub: "Measure and pay", color: '#8B6CFF',
            lessons: [
              { id: "ai-evals", title: "Evaluating AI apps", mins: 7, icon: "✅", ready: false },
              { id: "ai-cost", title: "Cost and speed", mins: 6, icon: "💸", ready: false },
            ],
          },
        ],
      },
      {
        id: 'professional', title: "Professional", subtitle: "AI in the real world",
        intro: "Running AI for real: serving models, MLOps, security, safety, privacy, fairness, scaling laws and designing an AI product.",
        chapters: [
          {
            title: "Running models", sub: "Serving and operations", color: '#FF6F59',
            lessons: [
              { id: "ai-serving", title: "Serving models: GPUs and batching", mins: 8, icon: "🖥️", ready: false },
              { id: "ai-mlops", title: "MLOps: models in production", mins: 7, icon: "🏭", ready: false },
            ],
          },
          {
            title: "Risks", sub: "Security and safety", color: '#FFC23D',
            lessons: [
              { id: "ai-prompt-injection", title: "Prompt injection and AI security", mins: 7, icon: "💉", ready: false },
              { id: "ai-safety", title: "AI safety", mins: 7, icon: "🛡️", ready: false },
            ],
          },
          {
            title: "Responsibility", sub: "People and data", color: '#1FBF9A',
            lessons: [
              { id: "ai-privacy", title: "Privacy and data", mins: 6, icon: "🔏", ready: false },
              { id: "ai-fairness", title: "Bias and fairness", mins: 6, icon: "⚖️", ready: false },
            ],
          },
          {
            title: "The big picture", sub: "Scale and design", color: '#8B6CFF',
            lessons: [
              { id: "ai-scaling-laws", title: "Scaling laws", mins: 7, icon: "📈", ready: false },
              { id: "ai-design-app", title: "Design an AI app", mins: 8, icon: "🏗️", ready: false },
              { id: "ai-careers", title: "Careers and next steps", mins: 6, icon: "🎓", ready: false },
            ],
          },
        ],
      },
    ],
  },
];

export function findTopic(id) { return TOPICS.find((t) => t.id === id); }

/** Flat list of lessons for a level, with chapter info. */
export function lessonsOf(level) {
  const out = [];
  (level.chapters || []).forEach((ch, ci) => ch.lessons.forEach((l) => out.push({ ...l, chapter: ch, ci })));
  return out;
}
