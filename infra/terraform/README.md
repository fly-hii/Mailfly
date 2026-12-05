# Terraform for Leafcloud

Leafcloud is an OpenStack cloud in Amsterdam, so this uses the official OpenStack provider.

Status: skeleton only. It defines the mail server firewall rules. Servers, networks, volumes
and floating IPs are added in the Phase 0 tasks (see the project plan).

```bash
cd infra/terraform/leafcloud
cp staging.tfvars.example staging.tfvars   # edit, never commit
terraform init
terraform plan -var-file=staging.tfvars
```

Before production: confirm with Leafcloud support that outbound port 25 is open and that
reverse DNS (PTR) can be set on the mail servers' floating IPs.
