/**
 * Types shared by the Mailfly apps and services.
 * Keep this package free of runtime dependencies so web, mobile and services can all use it.
 */
/** A customer of Mailfly: a college, a business or a corporate. */
export type TenantKind = 'institution' | 'business' | 'corporate' | 'personal';
export interface Tenant {
    id: string;
    kind: TenantKind;
    name: string;
    /** Primary mail domain, for example college.edu.in */
    domain: string;
    /** Which mailcow server in the pool hosts this tenant's mailboxes, for example "mail-1". */
    mailServer: string;
    createdAt: string;
}
export type MailboxRole = 'owner' | 'admin' | 'department_admin' | 'faculty' | 'student' | 'employee' | 'alumni';
export interface Mailbox {
    id: string;
    tenantId: string;
    /** Full address, for example 23cse045@college.edu.in */
    address: string;
    displayName: string;
    role: MailboxRole;
    quotaMb: number;
    active: boolean;
}
/** Standard health response returned by every Mailfly service at GET /health. */
export interface HealthResponse {
    status: 'ok';
    service: string;
    version: string;
}
