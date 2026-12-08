---
title: Zero-drama deploys with GitHub Actions
date: 2026-08-14
summary: A simple CI/CD workflow that tests, builds and deploys on every push to main.
---

The best deploy is the one nobody has to think about. Here's a GitHub Actions workflow that runs tests, builds a Docker image and deploys it whenever code lands on `main`.

## The workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test

  build-and-deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build image
        run: docker build -t ghcr.io/${{ github.repository }}:${{ github.sha }} .
      - name: Push image
        run: |
          echo "${{ secrets.GITHUB_TOKEN }}" | docker login ghcr.io -u ${{ github.actor }} --password-stdin
          docker push ghcr.io/${{ github.repository }}:${{ github.sha }}
```

## Why it's split into two jobs

`build-and-deploy` has `needs: test`, so nothing ships unless the tests pass. If a test fails, the run stops and you get a red cross on the commit instead of a broken server.

## Tag images with the commit SHA

Using `${{ github.sha }}` as the tag means every deploy points to an exact commit. Rolling back is just redeploying an older tag.

## Keep secrets in GitHub, not in the repo

Anything sensitive (server keys, cloud credentials) goes in **Settings → Secrets and variables → Actions**, and is read with `${{ secrets.NAME }}`. It never appears in your code or logs.

## Where to go next

- Add a deploy step for your platform (SSH to a VM, `kubectl apply`, or a cloud CLI).
- Add a staging environment that deploys from a `develop` branch.
- Turn on branch protection so `main` can only change through reviewed pull requests.
