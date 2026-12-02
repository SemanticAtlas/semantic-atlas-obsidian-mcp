default:
    @just --list

build:
    npm run build

test:
    npm test

check:
    npm run typecheck
    npm run lint
    npm test
    npm run build
    npm run test:community
    npm run check:community
    npm run check:reproducible

docs:
    npm run docs:llms
