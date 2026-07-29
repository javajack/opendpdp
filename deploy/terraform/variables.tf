variable "kubeconfig" {
  type        = string
  description = "Path to a customer-controlled kubeconfig."
}

variable "kube_context" {
  type        = string
  description = "Explicit Kubernetes context."
}

variable "namespace" {
  type        = string
  default     = "opendpdp-docs"
  description = "Dedicated namespace."
}

variable "image_repository" {
  type        = string
  default     = "ghcr.io/opendpdp/docs"
  description = "Verified documentation image repository."
}

variable "image_digest" {
  type        = string
  description = "Required immutable sha256 image digest."
  validation {
    condition     = can(regex("^sha256:[a-f0-9]{64}$", var.image_digest))
    error_message = "Use an immutable sha256 image digest."
  }
}
