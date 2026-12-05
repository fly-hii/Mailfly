variable "environment" {
  description = "staging or production"
  type        = string
}

variable "admin_cidrs" {
  description = "IP ranges allowed to reach SSH (office or VPN)"
  type        = list(string)
}
