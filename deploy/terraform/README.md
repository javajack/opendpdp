# Terraform reference

This example installs the documentation Helm chart into an existing customer-controlled Kubernetes
cluster. It deliberately does not create cloud networking, databases or keys because those choices
require a reviewed customer/sector threat and residency model.

Copy the example, pin provider versions in a lockfile, use a remote encrypted state backend with
restricted access and provide a verified image digest. Never place kubeconfig contents or secrets
in Terraform variables/state.
