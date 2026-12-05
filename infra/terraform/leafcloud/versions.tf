terraform {
  required_version = ">= 1.6"

  required_providers {
    openstack = {
      source  = "terraform-provider-openstack/openstack"
      version = "~> 3.0"
    }
  }
}

# Leafcloud is OpenStack. Credentials come from the standard OpenStack environment
# (an OS_CLOUD entry in ~/.config/openstack/clouds.yaml, or OS_* variables) on the
# operator's machine. Never put credentials in this folder.
provider "openstack" {}
