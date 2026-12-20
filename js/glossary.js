// Plain-language glossary. Tap any blue dotted word in a lesson to see its entry.
// Keep each "def" to one or two short sentences a 15-year-old can follow.
import g0 from './gloss/net-beginner-a.js';
import g1 from './gloss/net-beginner-b.js';
import g2 from './gloss/net-intermediate-a.js';
import g3 from './gloss/net-intermediate-b.js';
import g4 from './gloss/net-advanced-a.js';
import g5 from './gloss/net-advanced-b.js';
import g6 from './gloss/net-professional-a.js';
import g7 from './gloss/net-professional-b.js';
import g8 from './gloss/lx-beginner-a.js';
import g9 from './gloss/lx-beginner-b.js';
import g10 from './gloss/lx-intermediate-a.js';
import g11 from './gloss/lx-intermediate-b.js';
import g12 from './gloss/lx-advanced-a.js';
import g13 from './gloss/lx-advanced-b.js';
import g14 from './gloss/lx-professional-a.js';
import g15 from './gloss/lx-professional-b.js';
import g16 from './gloss/ct-beginner-a.js';
import g17 from './gloss/ct-beginner-b.js';
import g18 from './gloss/ct-intermediate-a.js';
import g19 from './gloss/ct-intermediate-b.js';
import g20 from './gloss/ct-advanced-a.js';
import g21 from './gloss/ct-advanced-b.js';
import g22 from './gloss/ct-professional-a.js';
import g23 from './gloss/ct-professional-b.js';
import g24 from './gloss/sd-beginner-a.js';
import g25 from './gloss/sd-beginner-b.js';
import g26 from './gloss/sd-intermediate-a.js';
import g27 from './gloss/sd-intermediate-b.js';
import g28 from './gloss/sd-advanced-a.js';
import g29 from './gloss/sd-advanced-b.js';
import g30 from './gloss/sd-professional-a.js';
import g31 from './gloss/sd-professional-b.js';
import g32 from './gloss/do-beginner-a.js';
import g33 from './gloss/do-beginner-b.js';
import g34 from './gloss/do-intermediate-a.js';
import g35 from './gloss/do-intermediate-b.js';
import g36 from './gloss/do-advanced-a.js';
import g37 from './gloss/do-advanced-b.js';
import g38 from './gloss/do-professional-a.js';
import g39 from './gloss/do-professional-b.js';
import g40 from './gloss/ai-beginner-a.js';
import g41 from './gloss/ai-beginner-b.js';
import g42 from './gloss/ai-intermediate-a.js';
import g43 from './gloss/ai-intermediate-b.js';
import g44 from './gloss/ai-advanced-a.js';
import g45 from './gloss/ai-advanced-b.js';
import g46 from './gloss/ai-professional-a.js';
import g47 from './gloss/ai-professional-b.js';

export const BASE = {
  server: { term: 'Server', def: 'A computer whose job is to serve other computers: it waits for requests and sends back answers, files or data.', eg: 'When you open Instagram, a server sends your feed to your phone.' },
  client: { term: 'Client', def: 'The device or app that asks a server for something.', eg: 'Your phone’s browser is a client when it asks a website for a page.' },
  request: { term: 'Request', def: 'A message a client sends to a server asking for something.', eg: '“Send me the home page, please.”' },
  response: { term: 'Response', def: 'The server’s reply to a request: the page, the data, or an error.' },
  cpu: { term: 'CPU', def: 'The processor: the part of a computer that does the actual calculating and runs instructions.' },
  ram: { term: 'RAM (memory)', def: 'Fast, short-term working space a computer uses while it runs programs. It is wiped when power goes off.' },
  storage: { term: 'Storage', def: 'Long-term space (hard disks, SSDs) where files and data stay even when the power is off.' },
  network: { term: 'Network', def: 'Computers connected together so they can send data to each other.' },
  internet: { term: 'Internet', def: 'A worldwide network of networks. Millions of separate networks agree to pass data along for each other.' },
  'ip-address': { term: 'IP address', def: 'A number that identifies a device on a network, so data knows where to go.', eg: '142.250.183.14 or the longer IPv6 kind like 2404:6800:4007::200e' },
  dns: { term: 'DNS', def: 'Domain Name System: the internet’s phone book. It turns names like example.com into IP addresses.' },
  packet: { term: 'Packet', def: 'A small chunk of data. Big files are split into many packets, sent separately and put back together at the other end.' },
  router: { term: 'Router', def: 'A device that forwards packets between networks, choosing the next hop towards the destination.' },
  'data-center': { term: 'Data center', def: 'A building full of servers, with power, cooling, network connections and security designed to keep them running all the time.' },
  'undersea-cable': { term: 'Undersea cable', def: 'Fibre-optic cable laid on the sea floor. Most data travelling between continents goes through these, not satellites.' },
  'on-premises': { term: 'On-premises (on-prem)', def: 'Running your servers yourself, on your own property or in space you rent, and managing everything about them.' },
  capex: { term: 'CapEx', def: 'Capital expense: a big up-front payment for something you then own, like buying servers.' },
  opex: { term: 'OpEx', def: 'Operating expense: an ongoing payment for what you use, like a monthly electricity bill or a cloud bill.' },
  capacity: { term: 'Capacity', def: 'How much work your systems can handle at once, for example how many users your servers can serve.' },
  'over-provisioning': { term: 'Over-provisioning', def: 'Buying more capacity than you need, so some of it sits idle and wastes money.' },
  'under-provisioning': { term: 'Under-provisioning', def: 'Having less capacity than demand, so things slow down or crash.' },
  mainframe: { term: 'Mainframe', def: 'A very large, powerful central computer. In the 1960s–70s one machine was often shared by a whole organisation.' },
  'time-sharing': { term: 'Time-sharing', def: 'Letting many users share one computer at the same time by giving each a tiny slice of its attention in turn.' },
  virtualization: { term: 'Virtualization', def: 'Using software to split one physical computer into several separate “virtual” computers.' },
  vm: { term: 'Virtual machine (VM)', def: 'A software computer that runs inside a real one. It has its own operating system and acts like a separate machine.' },
  hypervisor: { term: 'Hypervisor', def: 'The software layer that creates and runs virtual machines and shares the real hardware between them.' },
  os: { term: 'Operating system (OS)', def: 'The base software that runs a computer and lets apps use the hardware, like Windows, Linux, macOS, Android or iOS.' },
  'cloud-computing': { term: 'Cloud computing', def: 'Renting computing (servers, storage, databases, software) over the internet, on demand, and paying for what you use.' },
  nist: { term: 'NIST', def: 'The U.S. National Institute of Standards and Technology. Its 2011 definition of cloud computing (SP 800-145) is the one most courses use.' },
  'on-demand': { term: 'On-demand self-service', def: 'You can get computing resources yourself, whenever you want, without phoning or waiting for a person.' },
  'broad-network-access': { term: 'Broad network access', def: 'The service is reachable over the network from normal devices: phones, laptops, tablets.' },
  'resource-pooling': { term: 'Resource pooling', def: 'The provider’s hardware is shared by many customers, and handed out to each as needed.' },
  elasticity: { term: 'Rapid elasticity', def: 'Capacity can grow or shrink quickly, sometimes automatically, to match demand.' },
  'measured-service': { term: 'Measured service', def: 'Usage is metered, like an electricity meter, so you can see and pay for exactly what you use.' },
  scalability: { term: 'Scalability', def: 'The ability of a system to handle more work by adding resources.' },
  iaas: { term: 'IaaS', def: 'Infrastructure as a Service: you rent raw building blocks (virtual servers, storage, networks) and manage the software on top yourself.', eg: 'Amazon EC2' },
  paas: { term: 'PaaS', def: 'Platform as a Service: you bring your code, and the provider runs the servers, operating system and runtime for you.', eg: 'AWS Elastic Beanstalk, Google App Engine' },
  saas: { term: 'SaaS', def: 'Software as a Service: a finished app you simply use over the internet. The provider runs everything.', eg: 'Gmail, Zoom, Salesforce' },
  'public-cloud': { term: 'Public cloud', def: 'Cloud infrastructure that any company or person can sign up to use, run by a provider like AWS, Microsoft Azure or Google Cloud.' },
  'private-cloud': { term: 'Private cloud', def: 'Cloud infrastructure used by only one organisation. It may be run by them or by someone else, on their site or elsewhere.' },
  'hybrid-cloud': { term: 'Hybrid cloud', def: 'A mix of two or more cloud types (for example private + public) connected so data and apps can move between them.' },
  'community-cloud': { term: 'Community cloud', def: 'Cloud infrastructure shared by a group of organisations with common needs, such as government agencies.' },
  'multi-cloud': { term: 'Multi-cloud', def: 'Using services from more than one public cloud provider. A common term, but not one of NIST’s four official deployment models.' },
  'vendor-lock-in': { term: 'Vendor lock-in', def: 'When moving away from a provider becomes hard or costly because your systems depend on its specific services.' },
  latency: { term: 'Latency', def: 'The delay between asking for something and getting the answer, usually measured in milliseconds.' },
  aws: { term: 'AWS', def: 'Amazon Web Services: Amazon’s cloud platform, offering over 200 services that you rent over the internet.' },
  region: { term: 'Region', def: 'An AWS geographic area (like Mumbai or Hyderabad) containing several separate Availability Zones.' },
  az: { term: 'Availability Zone (AZ)', def: 'One or more data centers in a Region with their own power, cooling and networking, kept physically apart from the other AZs so one disaster can’t take them all down.' },
  'edge-location': { term: 'Edge location', def: 'A smaller AWS site in many cities worldwide that caches content close to users so it loads faster.' },
  'high-availability': { term: 'High availability', def: 'Designing a system so it keeps working even when some parts fail.' },
  'shared-responsibility': { term: 'Shared responsibility model', def: 'AWS secures the cloud itself (buildings, hardware, global network). You secure what you put in the cloud (your data, settings, users, passwords).' },
  'root-user': { term: 'Root user', def: 'The all-powerful login created with an AWS account. Protect it with MFA and don’t use it for everyday work.' },
  mfa: { term: 'MFA', def: 'Multi-factor authentication: logging in needs something you know (password) plus something you have (like a code from your phone).' },
  iam: { term: 'IAM', def: 'Identity and Access Management: the AWS service that controls who can log in and what each person or program is allowed to do.' },
  ec2: { term: 'Amazon EC2', def: 'Elastic Compute Cloud: rent virtual servers in AWS, by the second or hour.' },
  s3: { term: 'Amazon S3', def: 'Simple Storage Service: store any number of files (“objects”) in “buckets” and fetch them over the internet.' },
  rds: { term: 'Amazon RDS', def: 'Relational Database Service: AWS runs a SQL database (like MySQL or PostgreSQL) for you, including backups and patching.' },
  dynamodb: { term: 'Amazon DynamoDB', def: 'A fully managed NoSQL database built for fast reads and writes at any scale.' },
  lambda: { term: 'AWS Lambda', def: 'Run small pieces of code without managing any servers. You pay only while your code runs. This is called “serverless”.' },
  vpc: { term: 'Amazon VPC', def: 'Virtual Private Cloud: your own private, isolated network inside AWS where you place your resources.' },
  cloudfront: { term: 'Amazon CloudFront', def: 'AWS’s content delivery network: it serves your files from edge locations near your users.' },
  cloudwatch: { term: 'Amazon CloudWatch', def: 'Monitoring: collects metrics and logs from your AWS resources and can raise alarms.' },
  serverless: { term: 'Serverless', def: 'A way of building where you don’t manage servers at all. They still exist, but the provider handles them completely.' },
  'free-tier': { term: 'AWS Free Tier', def: 'AWS’s offer for new accounts. Accounts made from 15 July 2025 get up to US$200 in credits and a free plan lasting up to 6 months.' },
  budget: { term: 'AWS Budgets', def: 'A tool that warns you by email when your spending (or forecast) goes over an amount you set.' },
  console: { term: 'AWS Management Console', def: 'The website where you click through and manage your AWS services.' },
  encryption: { term: 'Encryption', def: 'Scrambling data so only someone with the right key can read it.' },
  backup: { term: 'Backup', def: 'An extra copy of data kept somewhere safe so you can restore it if the original is lost.' },
  'access-key': { term: 'Access key', def: 'A secret ID-and-password pair that lets programs and the CLI use your AWS account. Anyone who has it can act as you, so never share or publish it.' },
  cli: { term: 'CLI', def: 'Command Line Interface: a text tool where you type commands instead of clicking buttons.', eg: 'aws s3 ls lists your S3 buckets.' },
  sdk: { term: 'SDK', def: 'Software Development Kit: a code library that lets your own programs talk to a service like AWS.' },
  ebs: { term: 'Amazon EBS', def: 'Elastic Block Store: a virtual hard disk you attach to an EC2 server to hold its operating system and files.' },
  'route-53': { term: 'Amazon Route 53', def: 'AWS’s DNS service: it turns domain names like myshop.in into the addresses of your servers.' },
  ups: { term: 'UPS', def: 'Uninterruptible power supply: big batteries that keep servers running for a short time when the main power cuts out, until generators start.' },
  patching: { term: 'Patching', def: 'Installing updates that fix bugs and security holes in software and operating systems.' },
  arpanet: { term: 'ARPANET', def: 'An early computer network funded by the U.S. government. It first linked computers in 1969 and helped lead to today’s internet.' },

  // ---- Intermediate level ----
  'iam-user': { term: 'IAM user', def: 'A login inside an AWS account for one person or program, with its own long-term password or access keys.', eg: 'An old backup tool that can only work with access keys.' },
  'iam-group': { term: 'IAM group', def: 'A collection of IAM users. Give permissions to the group and every user in it gets them.', eg: '“Developers” or “Finance”.' },
  'iam-role': { term: 'IAM role', def: 'An identity with permissions but no password. People, apps or services put it on for a while and get temporary credentials.', eg: 'A server wears a role so it can read files from S3.' },
  policy: { term: 'Policy', def: 'A document that lists what is allowed or denied. AWS checks it on every request.', eg: '“Allow reading objects in the photos bucket.”' },
  'least-privilege': { term: 'Least privilege', def: 'Give only the permissions needed for the job, and nothing more.', eg: 'A report tool that can read one bucket, but not delete from it.' },
  'temporary-credentials': { term: 'Temporary credentials', def: 'Access details that stop working by themselves after a set time, so a leaked copy is only useful briefly.' },
  'identity-center': { term: 'IAM Identity Center', def: 'The AWS service for signing people in to one or many AWS accounts with a single login.' },
  ami: { term: 'AMI', def: 'Amazon Machine Image: a ready-made template for a virtual server, including its operating system and any software already installed.', eg: 'An Ubuntu Linux image.' },
  instance: { term: 'Instance', def: 'One running virtual server in EC2.' },
  'instance-type': { term: 'Instance type', def: 'The size and shape of a virtual server: how much CPU, memory and network it gets.', eg: 't3.micro has 2 virtual CPUs and 1 GiB of memory.' },
  graviton: { term: 'AWS Graviton', def: 'Processors designed by AWS using the Arm architecture. Instance types with a “g” after the generation number use them.', eg: 'm7g.large' },
  'key-pair': { term: 'Key pair', def: 'Two matching digital keys used to log in to a server: AWS keeps the public one, you keep the private one secret.' },
  'user-data': { term: 'User data', def: 'A script you give a new EC2 server to run by itself the first time it starts.', eg: 'Install a web server and start it.' },
  'savings-plan': { term: 'Savings Plan', def: 'A promise to spend a set amount per hour for 1 or 3 years, in return for lower prices.' },
  'reserved-instance': { term: 'Reserved Instance', def: 'A discount for committing to a particular server configuration for 1 or 3 years.' },
  spot: { term: 'Spot Instance', def: 'Spare EC2 capacity at a big discount, which AWS can take back with two minutes’ warning.' },
  'object-storage': { term: 'Object storage', def: 'Storage where each file is kept whole, with a name and details, and is fetched over the network by that name.', eg: 'Amazon S3' },
  'block-storage': { term: 'Block storage', def: 'Storage that works like a raw hard disk: a computer formats it and puts files on it.', eg: 'Amazon EBS' },
  object: { term: 'Object', def: 'One file stored in S3, together with its name (key) and details about it.', eg: 'photos/cat.jpg' },
  'storage-class': { term: 'Storage class', def: 'A price and access plan for an S3 object. Classes for rarely opened files cost less to store but more to read.' },
  'lifecycle-rule': { term: 'Lifecycle rule', def: 'An instruction that moves S3 objects to cheaper storage, or deletes them, after a number of days.' },
  versioning: { term: 'Versioning', def: 'An S3 setting that keeps old copies when a file is overwritten or deleted, so you can get them back.' },
  durability: { term: 'Durability', def: 'How unlikely it is that stored data gets lost.', eg: 'S3 is designed for 99.999999999% durability a year.' },
  snapshot: { term: 'Snapshot', def: 'A saved copy of a disk at one moment in time, used for backup or to make new disks.' },
  efs: { term: 'Amazon EFS', def: 'Elastic File System: a shared folder that many Linux servers can use at once. It grows and shrinks by itself.' },
  'instance-store': { term: 'Instance store', def: 'Very fast disk space inside the physical host. It is temporary: the data is lost when the server stops.' },
  subnet: { term: 'Subnet', def: 'A smaller slice of your VPC’s addresses. Each subnet sits in one Availability Zone.' },
  cidr: { term: 'CIDR block', def: 'A short way to write a range of IP addresses. The smaller the number after the slash, the bigger the range.', eg: '10.0.0.0/16 is 65,536 addresses.' },
  'route-table': { term: 'Route table', def: 'A list of rules that says where network traffic leaving a subnet should go.' },
  'internet-gateway': { term: 'Internet gateway', def: 'The door that connects a VPC to the internet.' },
  'nat-gateway': { term: 'NAT gateway', def: 'A one-way door: private servers can reach out to the internet, but strangers can’t start a connection in.' },
  'security-group': { term: 'Security group', def: 'A firewall around a resource such as a server. It lists what traffic is allowed; everything else is blocked.' },
  nacl: { term: 'Network ACL', def: 'A second firewall at the edge of a subnet, with numbered allow and deny rules.' },
  firewall: { term: 'Firewall', def: 'A filter that decides which network traffic may pass.' },
  port: { term: 'Port', def: 'A numbered door on a computer. Each kind of service usually listens at its own number.', eg: '443 for HTTPS websites.' },
  stateful: { term: 'Stateful firewall', def: 'A firewall that remembers conversations: if a request was allowed in, the reply is allowed out automatically.' },
  'relational-database': { term: 'Relational database', def: 'A database that keeps data in tables with rows and columns, and can link tables together.', eg: 'MySQL, PostgreSQL' },
  sql: { term: 'SQL', def: 'The language used to ask questions of relational databases.', eg: 'SELECT name FROM customers' },
  nosql: { term: 'NoSQL database', def: 'A database that doesn’t rely on fixed tables and joins, usually built for speed at large scale.', eg: 'Amazon DynamoDB' },
  'multi-az': { term: 'Multi-AZ', def: 'Keeping a live copy in another Availability Zone, ready to take over if the first one fails.' },
  failover: { term: 'Failover', def: 'Switching automatically to a standby when the main system fails.' },
  'read-replica': { term: 'Read replica', def: 'A read-only copy of a database that takes some of the reading work off the main one.' },
  'partition-key': { term: 'Partition key', def: 'The value DynamoDB uses to decide where an item is stored and to find it again quickly.', eg: 'user_id' },
  'load-balancer': { term: 'Load balancer', def: 'A traffic manager that shares requests between several servers.' },
  'health-check': { term: 'Health check', def: 'A small regular test that asks a server “are you OK?”. Servers that fail stop getting traffic.' },
  'target-group': { term: 'Target group', def: 'A set of servers, containers or functions that a load balancer sends traffic to.' },
  'auto-scaling': { term: 'Auto Scaling', def: 'Adding servers when demand rises and removing them when it falls, without a person doing it.' },
  'launch-template': { term: 'Launch template', def: 'A saved recipe for new EC2 servers: image, size, security groups and more.' },
  stateless: { term: 'Stateless', def: 'Keeping no important data on the server itself, so any copy can serve anyone and can be removed safely.' },
  'dns-record': { term: 'DNS record', def: 'One entry in the internet’s address book, such as “this name points to that address”.' },
  ttl: { term: 'TTL', def: 'Time to live: how long a copy may be kept before checking for a fresh one.' },
  cache: { term: 'Cache', def: 'A nearby copy of something, kept so it doesn’t need to be fetched from far away again.' },
  cdn: { term: 'CDN', def: 'Content delivery network: servers around the world that keep copies of content close to people.', eg: 'Amazon CloudFront' },
  metric: { term: 'Metric', def: 'A number measured again and again over time.', eg: 'CPU use, every 5 minutes.' },
  alarm: { term: 'Alarm', def: 'A rule that watches a metric and reacts when it crosses a line.' },
  log: { term: 'Log', def: 'A written diary of events from an app or system, one line at a time.' },
  sns: { term: 'Amazon SNS', def: 'Simple Notification Service: sends messages to people and systems, such as an email when an alarm goes off.' },
  cloudtrail: { term: 'AWS CloudTrail', def: 'Records who did what in your AWS account, and when.' },
  'cost-explorer': { term: 'AWS Cost Explorer', def: 'Charts of what you have spent on AWS, and a forecast of what you will spend.' },
  'data-transfer-out': { term: 'Data transfer out', def: 'Data leaving AWS for the internet. After a monthly free allowance, it is charged per gigabyte.' },
  tag: { term: 'Tag', def: 'A label you stick on an AWS resource, as a name and a value.', eg: 'project = website' },
  // Advanced
  'lambda-function': { term: 'Function (Lambda)', def: 'One small piece of code with one job, run by AWS Lambda when it’s needed.' },
  trigger: { term: 'Trigger', def: 'The event that makes a function run.', eg: 'a new file, a web request, a time of day' },
  concurrency: { term: 'Concurrency', def: 'How many copies of something are running at the same moment.' },
  'cold-start': { term: 'Cold start', def: 'The short extra delay when Lambda has to set up a new copy of your function.' },
  'api-gateway': { term: 'Amazon API Gateway', def: 'The front desk for an app: it receives requests, checks them and sends each one to the right code.' },
  api: { term: 'API', def: 'A list of things one program may ask another to do, with agreed ways to ask.', eg: 'GET /orders' },
  waf: { term: 'AWS WAF', def: 'Web application firewall: reads web requests and blocks harmful ones.' },
  throttling: { term: 'Throttling', def: 'Slowing down or refusing requests when someone sends too many.' },
  'step-functions': { term: 'AWS Step Functions', def: 'Runs the steps of a process in order and remembers how far it got.' },
  workflow: { term: 'Workflow', def: 'A set of steps with an order, like a flow chart that runs.' },
  backoff: { term: 'Exponential backoff', def: 'Waiting longer after each failed try, such as 1, 2, then 4 seconds.' },
  container: { term: 'Container', def: 'An app packed together with everything it needs, so it runs the same on any machine.' },
  'container-image': { term: 'Container image', def: 'The sealed, unchanging package that containers are started from.' },
  dockerfile: { term: 'Dockerfile', def: 'A small text file with the steps to build a container image.' },
  registry: { term: 'Registry', def: 'A library that stores container images.', eg: 'Amazon ECR, Docker Hub' },
  orchestration: { term: 'Orchestration', def: 'Deciding where containers run, watching them and restarting them when they fail.' },
  fargate: { term: 'AWS Fargate', def: 'Runs containers without any servers for you to manage.' },
  kubernetes: { term: 'Kubernetes', def: 'A popular open-source system for running many containers. Also written K8s.' },
  queue: { term: 'Queue', def: 'A waiting line for messages, so work can be handled later and nothing is lost.' },
  sqs: { term: 'Amazon SQS', def: 'Simple Queue Service: AWS’s waiting line for messages between parts of an app.' },
  decoupling: { term: 'Decoupling', def: 'Letting parts of a system work separately, so that one can fail or be slow without stopping the others.' },
  'visibility-timeout': { term: 'Visibility timeout', def: 'The time a message stays hidden while one worker is handling it.' },
  idempotent: { term: 'Idempotent', def: 'Safe to repeat: doing it twice gives the same result as doing it once.' },
  dlq: { term: 'Dead-letter queue', def: 'A side queue for messages that failed several times.' },
  topic: { term: 'Topic', def: 'A channel you publish a message to. Everyone subscribed to it gets a copy.' },
  'fan-out': { term: 'Fan-out', def: 'Sending one message to many receivers, each with its own copy.' },
  eventbridge: { term: 'Amazon EventBridge', def: 'Reads events, sends them to whoever asked for that kind, and can start jobs on a schedule.' },
  iac: { term: 'Infrastructure as code', def: 'Describing servers, networks and databases in files, so a computer can build them the same way every time.' },
  cloudformation: { term: 'AWS CloudFormation', def: 'Builds AWS resources from a template file.' },
  stack: { term: 'Stack', def: 'A set of resources built together from one CloudFormation template.' },
  'change-set': { term: 'Change set', def: 'A preview of what CloudFormation will do before it does it.' },
  drift: { term: 'Drift', def: 'When the real system no longer matches the file that describes it.' },
  cdk: { term: 'AWS CDK', def: 'Lets you describe AWS resources in a programming language such as Python.' },
  terraform: { term: 'Terraform', def: 'HashiCorp’s tool for describing infrastructure in files. It works with many clouds.' },
  pipeline: { term: 'Pipeline', def: 'An automatic path that builds, tests and ships each change.' },
  ci: { term: 'Continuous integration', def: 'Merging code often, and building and testing it automatically each time.' },
  deployment: { term: 'Deployment', def: 'Putting a new version of software live.' },
  rolling: { term: 'Rolling update', def: 'Replacing old servers or containers with new ones a few at a time.' },
  canary: { term: 'Canary release', def: 'Giving a new version to a small share of visitors first.' },
  rollback: { term: 'Rollback', def: 'Going back to the last version that worked.' },
  kms: { term: 'AWS KMS', def: 'Key Management Service: keeps encryption keys in secure hardware and uses them for you.' },
  'envelope-encryption': { term: 'Envelope encryption', def: 'Locking data with one key, then locking that key with another.' },
  'secrets-manager': { term: 'AWS Secrets Manager', def: 'Stores passwords and keys safely, hands them to your app when it runs, and can change them regularly.' },
  'parameter-store': { term: 'Parameter Store', def: 'A place in AWS Systems Manager for settings your app reads when it runs.' },
  ddos: { term: 'DDoS attack', def: 'Flooding a website with traffic from many computers so real visitors can’t get in.' },
  shield: { term: 'AWS Shield', def: 'Protects against DDoS attacks. The Standard version is on for every AWS customer at no extra charge.' },
  'sql-injection': { term: 'SQL injection', def: 'Typing database commands into a form, hoping the database obeys them.' },
  xss: { term: 'Cross-site scripting', def: 'Hiding a small program in a web page or comment so that it runs on other visitors’ screens.' },
  guardduty: { term: 'Amazon GuardDuty', def: 'Watches your AWS account for suspicious behaviour and reports it.' },
  finding: { term: 'Finding', def: 'One report from a security service: what it saw, where, and how serious it is.' },
  inspector: { term: 'Amazon Inspector', def: 'Scans servers, container images and functions for known weak spots.' },
  macie: { term: 'Amazon Macie', def: 'Looks for private data in S3, such as card numbers.' },
  'security-hub': { term: 'AWS Security Hub', def: 'Brings security findings from many services together in one place.' },
  spof: { term: 'Single point of failure', def: 'One part that stops the whole system if it fails.' },
  'static-stability': { term: 'Static stability', def: 'Having enough already running, so a failure needs no emergency changes.' },
  'circuit-breaker': { term: 'Circuit breaker', def: 'Code that stops calling a failing service for a while, so it can recover.' },
  'chaos-engineering': { term: 'Chaos engineering', def: 'Breaking things on purpose, carefully, to learn whether the system copes.' },
  'disaster-recovery': { term: 'Disaster recovery', def: 'The plan for getting a system working again after something very bad happens.' },
  rpo: { term: 'RPO', def: 'Recovery Point Objective: the most data, measured in time, you accept losing.', eg: '1 hour' },
  rto: { term: 'RTO', def: 'Recovery Time Objective: the longest time you accept being closed.', eg: '4 hours' },
  'well-architected': { term: 'Well-Architected Framework', def: 'AWS’s guide to good design. It has six pillars: operations, security, reliability, performance, cost and sustainability.' },
  'trade-off': { term: 'Trade-off', def: 'Giving up a little of one thing to get more of another.', eg: 'A second Region: more safety, higher bill.' },
  adr: { term: 'Architecture decision record (ADR)', def: 'A short note that explains one important decision: the problem, the choice and what was given up.' },
  elasticache: { term: 'Amazon ElastiCache', def: 'A managed cache that keeps answers in memory. It works with Valkey, Redis OSS and Memcached.' },
  account: { term: 'AWS account', def: 'A separate container for your AWS resources, with its own users, limits and costs.' },
  'blast-radius': { term: 'Blast radius', def: 'Everything that can be harmed when one thing goes wrong. Good design keeps it small.' },
  organizations: { term: 'AWS Organizations', def: 'A service that groups many AWS accounts into one tree, with shared rules and one bill.' },
  ou: { term: 'Organizational unit (OU)', def: 'A folder for AWS accounts. Rules placed on it apply to every account inside.' },
  scp: { term: 'Service control policy (SCP)', def: 'A rule that sets the outer limit of what accounts in an organization may do. It never gives permission by itself.' },
  'landing-zone': { term: 'Landing zone', def: 'A prepared set of AWS accounts with logins, logs and safety rules already in place, ready for teams to use.' },
  'control-tower': { term: 'AWS Control Tower', def: 'A service that builds and looks after a landing zone, following AWS’s recommended setup.' },
  'vpc-peering': { term: 'VPC peering', def: 'A private, direct link between exactly two VPCs.' },
  'transit-gateway': { term: 'AWS Transit Gateway', def: 'A central hub. Many VPCs and office networks plug into it once and can reach each other, if you allow it.' },
  privatelink: { term: 'AWS PrivateLink', def: 'A private door from your VPC to one service, without opening the whole network or using the internet.' },
  vpn: { term: 'VPN', def: 'Virtual private network: an encrypted tunnel through a public network such as the internet.' },
  'direct-connect': { term: 'AWS Direct Connect', def: 'A dedicated cable connection between your network and AWS that avoids the public internet.' },
  outposts: { term: 'AWS Outposts', def: 'AWS’s own hardware placed in your building and looked after by AWS.' },
  'seven-rs': { term: 'The 7 Rs', def: 'Seven ways to treat an app in a migration: retire, retain, rehost, relocate, repurchase, replatform, refactor.' },
  'strangler-fig': { term: 'Strangler fig pattern', def: 'Replacing an old system one feature at a time until nothing of it is left.' },
  cutover: { term: 'Cutover', def: 'The moment when people are switched from the old system to the new one.' },
  dms: { term: 'AWS Database Migration Service (DMS)', def: 'A service that copies databases to AWS and keeps the copy up to date while people still use the original.' },
  cdc: { term: 'Change data capture (CDC)', def: 'Noticing every new change in a database and sending it on.' },
  datasync: { term: 'AWS DataSync', def: 'A service that copies files and objects over the network and checks that they arrived correctly.' },
  'data-lake': { term: 'Data lake', def: 'One place that holds all kinds of data in its original form, ready to be studied later.' },
  'data-warehouse': { term: 'Data warehouse', def: 'A database for reports, filled with cleaned and organised data.' },
  redshift: { term: 'Amazon Redshift', def: 'AWS’s managed data warehouse.' },
  glue: { term: 'AWS Glue', def: 'A service that lists what data you have and cleans and reshapes it.' },
  etl: { term: 'ETL', def: 'Extract, transform, load: take data out, clean or reshape it, and put it somewhere useful.' },
  athena: { term: 'Amazon Athena', def: 'A service that answers SQL questions directly on files in S3, with no servers to run.' },
  parquet: { term: 'Parquet', def: 'An open file format that stores data column by column, so big questions read much less.' },
  partitioning: { term: 'Partitioning', def: 'Splitting data into folders, such as one per year, so a question only reads the folders it needs.' },
  streaming: { term: 'Streaming data', def: 'Data that’s handled continuously, as it arrives, instead of in one big pile later.' },
  batch: { term: 'Batch processing', def: 'Collecting data for a while and then processing it all together.', eg: 'Monthly salaries.' },
  kinesis: { term: 'Amazon Kinesis Data Streams', def: 'A service that carries streams of small records. Several apps can read the same records.' },
  shard: { term: 'Shard', def: 'One lane of a Kinesis stream. Each shard can carry a limited amount of data each second.' },
  firehose: { term: 'Amazon Data Firehose', def: 'A service that collects streaming data and delivers it to places such as S3 or Redshift.' },
  finops: { term: 'FinOps', def: 'Engineers, finance and managers working together to get good value from cloud spending.' },
  'compute-optimizer': { term: 'AWS Compute Optimizer', def: 'A service that looks at how busy your resources are and suggests better sizes.' },
  quota: { term: 'Service quota', def: 'A limit on how much of something your AWS account may use. Many can be raised if you ask.' },
  'load-shedding': { term: 'Load shedding', def: 'Politely refusing some requests when there are too many, so the rest still work.' },
  'presigned-url': { term: 'Presigned URL', def: 'A special link that lets someone upload or download one file in S3 for a limited time.' },
  mediaconvert: { term: 'AWS Elemental MediaConvert', def: 'A service that turns a video file into other sizes and formats.' },
  'adaptive-streaming': { term: 'Adaptive streaming', def: 'Video whose quality goes up and down with your connection, so it keeps playing.' },
  'global-accelerator': { term: 'AWS Global Accelerator', def: 'Gives your app two fixed addresses and carries traffic over AWS’s own network, starting near the user.' },
  'global-tables': { term: 'DynamoDB global tables', def: 'A DynamoDB table with copies in several Regions, each of which can be read and written.' },
  https: { term: 'HTTPS', def: 'The safe way to talk to websites and apps: everything sent is encrypted on the way.' },
  database: { term: 'Database', def: 'A program that stores data in an organised way and finds it again quickly.' },
};

// Topic files add their own terms; a key already in BASE is never overwritten.
export const PARTS = [g0, g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12, g13, g14, g15, g16, g17, g18, g19, g20, g21, g22, g23, g24, g25, g26, g27, g28, g29, g30, g31, g32, g33, g34, g35, g36, g37, g38, g39, g40, g41, g42, g43, g44, g45, g46, g47];
/** Which course each topic file belongs to, so the glossary page lists only live courses' terms. */
export const PART_TOPIC = ['networking', 'networking', 'networking', 'networking', 'networking', 'networking', 'networking', 'networking', 'linux', 'linux', 'linux', 'linux', 'linux', 'linux', 'linux', 'linux', 'containers', 'containers', 'containers', 'containers', 'containers', 'containers', 'containers', 'containers', 'system-design', 'system-design', 'system-design', 'system-design', 'system-design', 'system-design', 'system-design', 'system-design', 'devops', 'devops', 'devops', 'devops', 'devops', 'devops', 'devops', 'devops', 'ai', 'ai', 'ai', 'ai', 'ai', 'ai', 'ai', 'ai'];
export const GLOSSARY = { ...PARTS.reduce((a, g) => ({ ...a, ...g }), {}), ...BASE };
