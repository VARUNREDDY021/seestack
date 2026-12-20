// Glossary terms added by the ct beginner lessons (part b). Same format as js/glossary.js.
export default {
  'image-layer': { term: 'Image layer', def: 'One read-only slice of a container image. Each file-changing step in a Dockerfile adds one layer on top of the last.' },
  'build-cache': { term: 'Build cache', def: 'Layers Docker kept from earlier builds. A step whose command and files haven’t changed is reused instead of run again.' },
  'image-digest': { term: 'Image digest', def: 'A fingerprint worked out from an image’s content. The same content always has the same digest, so it never points anywhere else.', eg: 'sha256:2e86…' },
  'image-manifest': { term: 'Image manifest', def: 'A small JSON file in a registry that describes an image, including which layers make it up.' },
  'docker-hub': { term: 'Docker Hub', def: 'Docker’s public registry, at docker.io. Docker uses it when an image name doesn’t say which registry.' },
  'official-image': { term: 'Docker Official Image', def: 'An image on Docker Hub reviewed and published by a team that Docker sponsors. These live in the library namespace.', eg: 'node, nginx, postgres' },
  'docker-host': { term: 'Host', def: 'The computer that Docker runs on. Its containers run inside it and share its operating system.' },
  volume: { term: 'Volume', def: 'Storage that Docker creates and manages outside any container. Its data stays when the container is removed.', eg: 'docker run -v shop-data:/data shop' },
  'bind-mount': { term: 'Bind mount', def: 'A folder from your own computer shown inside a container. Both sides see and change the same files.' },
  'docker-compose': { term: 'Docker Compose', def: 'A tool that runs an app made of several containers from one file, compose.yaml.', eg: 'docker compose up' },
  'compose-service': { term: 'Service (Compose)', def: 'One part of a Compose app, such as the website or the database. Compose runs it as one or more containers and lets other services reach it by its name.' },
};
