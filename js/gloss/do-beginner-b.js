// Glossary terms added by the do beginner lessons (part b). Same format as js/glossary.js.
export default {
  mainline: { term: 'Mainline (trunk)', def: 'The one shared line of code the whole team builds on. In Git it is usually the branch called main.', eg: 'main' },
  build: { term: 'Build', def: 'The automatic step that turns source code into something that can run, such as a program, a bundle of web files or a container image. It often runs the tests too.' },
  runner: { term: 'Runner', def: 'A machine that a CI service uses to run your build and tests. It starts clean, so it only has what your workflow sets up.', eg: 'ubuntu-latest on GitHub Actions' },
  'unit-test': { term: 'Unit test', def: 'A small automatic test that checks one piece of code, such as one function, on its own. It runs in milliseconds.' },
  'integration-test': { term: 'Integration test', def: 'A test that checks your code working with a real outside part, such as a database or another service.' },
  'end-to-end-test': { term: 'End-to-end test', def: 'A test that drives the whole running app the way a user would, for example by clicking through a web page. Slow, but close to real life.' },
  'test-pyramid': { term: 'Test pyramid', def: 'A rule of thumb for mixing tests: lots of fast unit tests at the bottom, fewer integration tests, and very few slow end-to-end tests at the top.' },
  'flaky-test': { term: 'Flaky test', def: 'A test that sometimes passes and sometimes fails on the same code, often because of timing. It makes people stop trusting the tests.' },
  staging: { term: 'Staging', def: 'A practice copy of production, set up as much like it as possible, where a new version is checked before real users get it.' },
  production: { term: 'Production (prod)', def: 'The live environment that real users use. Mistakes here affect real people and real data.' },
  artifact: { term: 'Build artifact', def: 'The finished file or package that a build produces, such as a zip of web files, a program or a container image. It is stored and later deployed.' },
  semver: { term: 'Semantic versioning (SemVer)', def: 'Version numbers written MAJOR.MINOR.PATCH. Bump MAJOR for changes that break users, MINOR for new features that don’t, PATCH for bug fixes.', eg: '2.4.1' },
  'git-tag': { term: 'Git tag', def: 'A name stuck on one exact commit, usually to mark a release such as v1.0. Unlike a branch, it is meant to stay put.', eg: 'git tag -a v1.4 -m "my version 1.4"' },
};
