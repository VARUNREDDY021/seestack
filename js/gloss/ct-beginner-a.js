// Glossary terms added by the ct beginner lessons (part a). Same format as js/glossary.js.
export default {
  docker: { term: 'Docker', def: 'A popular set of tools for building container images and running containers.', eg: 'docker run hello-world' },
  immutable: { term: 'Immutable', def: 'Cannot be changed after it is made. To get something different, you make a new one.', eg: 'Container images are immutable.' },
  'image-tag': { term: 'Image tag', def: 'The part after the colon in an image name. It usually names a version. If you leave it out, Docker uses latest.', eg: 'node:22' },
  'docker-daemon': { term: 'Docker daemon', def: 'The background program (dockerd) that manages containers. The docker command you type sends it requests.' },
  'base-image': { term: 'Base image', def: 'The image a Dockerfile starts from, named in its FROM line. Your own steps are added on top of it.', eg: 'FROM node:22' },
  'build-context': { term: 'Build context', def: 'The folder whose files docker build sends to the builder. COPY can only reach files inside it.', eg: 'The . in docker build -t todo-app .' },
};
