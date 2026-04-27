# DevSecOps Showcase: Trivy CI/CD Integration

This repository is designed specifically as a functional demonstration for integrating **Trivy**, an open-source vulnerability scanner by Aqua Security, into a GitHub Actions CI/CD pipeline.

## 🎯 Goal

To showcase how Trivy can automatically identify and block code containing critical vulnerabilities, misconfigurations, and leaked secrets before it is merged or deployed.

## 🐛 Intentionally Vulnerable Components

This repository is seeded with several security anti-patterns to trigger Trivy's scanners:

1. **Vulnerable Dependencies (SCA)**
   - The `package.json` relies on older versions of `express` and `lodash` which carry known Common Vulnerabilities and Exposures (CVEs) (e.g., Prototype Pollution).
   - *Trivy will flag these during the filesystem (`fs`) scan.*

2. **Hardcoded Secrets**
   - The `index.js` file contains an active-looking (but dummy) AWS Access Key and Secret Key.
   - *Trivy will detect these using its secret scanner, preventing credential leakage.*

3. **Insecure Infrastructure as Code (IaC)**
   - The `Dockerfile` is misconfigured. It runs the application as the root user instead of a dedicated service account.
   - It also uses an outdated base image (`node:14-alpine`) which has underlying OS vulnerabilities.
   - *Trivy will catch the base image OS vulnerabilities during the image scan and the root permission issue during the configuration (`config`) scan.*

## 🚀 The Pipeline (`.github/workflows/trivy-pipeline.yml`)

The GitHub Actions workflow triggers on pushes and pull requests to the `main` branch. It operates in two main phases:

1. **Static/Filesystem Phase (`trivy fs`)**: Scans the codebase for vulnerable package lockfiles, IaC misconfigurations, and plain-text secrets.
2. **Container Image Phase (`trivy image`)**: Builds the Docker container locally and scans the resulting image for OS-level and application library vulnerabilities before pushing to any registry.

## 💡 Talking Points for Tech Leadership

When presenting this to your Tech Lead, consider highlighting the following:

- **Shift-Left Security:** Trivy catches issues during the Pull Request phase, which saves developers' time fixing issues post-deployment.
- **Unified Tooling:** You don't need separate, disparate tools for container scanning, software composition analysis (SCA), infrastructure as code (IaC) linting, and secret detection. Trivy effortlessly handles all four.
- **Fail-Fast Gates:** You can configure the pipeline's `severity` attribute to fail builds strictly for `CRITICAL` or `HIGH` vulnerabilities while simply warning on `MEDIUM` or `LOW` ones depending on the team's capacity and risk appetite.
- **Native Integration:** Notice the simplicity of using `aquasecurity/trivy-action`. It integrates natively into GitHub Actions with just a few intuitive lines of YAML.

---

> **Note:** Please ensure you never push real production credentials or fully vulnerable code to a public/production repository. This repo is strictly structured for demonstration purposes.
