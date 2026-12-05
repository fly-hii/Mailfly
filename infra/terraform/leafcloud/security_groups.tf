# Firewall rules for the mailcow servers. Only mail ports, web and SSH from admin IPs.

resource "openstack_networking_secgroup_v2" "mail" {
  name        = "mailfly-${var.environment}-mail"
  description = "Mailfly mailcow servers"
}

locals {
  mail_public_tcp_ports = {
    smtp       = 25
    smtps      = 465
    submission = 587
    imaps      = 993
    https      = 443
    http       = 80   # needed for Let's Encrypt certificate renewal
    sieve      = 4190
  }
}

resource "openstack_networking_secgroup_rule_v2" "mail_public" {
  for_each          = local.mail_public_tcp_ports
  security_group_id = openstack_networking_secgroup_v2.mail.id
  direction         = "ingress"
  ethertype         = "IPv4"
  protocol          = "tcp"
  port_range_min    = each.value
  port_range_max    = each.value
  remote_ip_prefix  = "0.0.0.0/0"
  description       = each.key
}

resource "openstack_networking_secgroup_rule_v2" "mail_ssh" {
  for_each          = toset(var.admin_cidrs)
  security_group_id = openstack_networking_secgroup_v2.mail.id
  direction         = "ingress"
  ethertype         = "IPv4"
  protocol          = "tcp"
  port_range_min    = 22
  port_range_max    = 22
  remote_ip_prefix  = each.value
  description       = "ssh from admin"
}
