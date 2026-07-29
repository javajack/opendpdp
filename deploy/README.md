# Deployment references

These assets deploy the **OpenDPDP documentation site**, not a completed privacy operations
backend. They demonstrate the repository's self-hosting, hardening, upgrade and exit conventions.
The product architecture pages specify the future control plane and connector deployment.

```bash
docker compose up --build
helm lint deploy/helm/opendpdp-docs
kubectl apply --dry-run=server -f deploy/kubernetes/
```

Pin released image digests and verify signatures/SBOM in production. The local Compose binding is
loopback-only and uses no analytics/telemetry.
