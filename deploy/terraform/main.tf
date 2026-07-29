terraform {
  required_version = ">= 1.7.0"
  required_providers {
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.0"
    }
    helm = {
      source  = "hashicorp/helm"
      version = "~> 2.0"
    }
  }
}

provider "kubernetes" {
  config_path    = var.kubeconfig
  config_context = var.kube_context
}

provider "helm" {
  kubernetes {
    config_path    = var.kubeconfig
    config_context = var.kube_context
  }
}

resource "kubernetes_namespace_v1" "docs" {
  metadata {
    name = var.namespace
    labels = {
      "pod-security.kubernetes.io/enforce" = "restricted"
    }
  }
}

resource "helm_release" "docs" {
  name      = "opendpdp-docs"
  namespace = kubernetes_namespace_v1.docs.metadata[0].name
  chart     = "${path.module}/../helm/opendpdp-docs"

  set {
    name  = "image.repository"
    value = var.image_repository
  }

  set {
    name  = "image.digest"
    value = var.image_digest
  }
}
