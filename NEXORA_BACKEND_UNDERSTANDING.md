# Nexora Backend Understanding

## Product Understanding

Nexora is a Nigeria-first technology opportunities platform for students, fresh graduates, and emerging professionals. The MVP provides public access to relevant technology opportunities while protecting user information and restricting administrative actions.

Node.js, Express.js, MongoDB, and REST APIs are the current working implementation direction from the draft SRS, but they have not received final team approval. I will treat this stack as proposed and may raise a change request if the team confirms a different architecture.

## Roles and Responsibilities

- **Student:** Registers and logs in, maintains a student profile under an approved visibility policy, and saves or unsaves opportunities owned by the student.
- **Employer:** Registers and manages eligible organisations and submissions within approved ownership and moderation rules.
- **Administrator:** Moderates submissions, manages approved verification procedures, views operational analytics, and generates audit records.
- **Visitor:** Searches and browses only published, eligible opportunities without authentication.

I am responsible only for backend implementation and frontend/backend API integration. I will not implement React components, CSS, pages, or frontend screens.

## Core Business Rules

1. Public opportunity listings must include only opportunities with `Published` status.
2. Only students may save opportunities, and students may access only their own saved opportunities.
3. Active public opportunity search results must exclude expired opportunities. Explicit no-deadline opportunities remain eligible while published. Expired opportunities must not be represented as open.
4. Employers may manage only their own organisation and their own submitted opportunities.
5. Every employer-submitted opportunity will begin with `Pending` status.
6. Employers cannot publish or approve their own opportunities, and they must not modify administrative moderation decisions.
7. Employers may edit only permitted fields and only in permitted moderation states; those editing states remain an unresolved team decision.
8. Only administrators may approve or reject submissions.
9. CVs and private student profile information must not be exposed through public endpoints. Other profile-field visibility requires an approved policy.
10. Passwords must be hashed with a modern password hashing algorithm and never stored or logged in plaintext.
11. Protected operations must verify authentication, role, and ownership as applicable.
12. Important administrative actions must create audit records.
13. A verified organisation label must be used only after an established verification procedure; registration alone does not verify an organisation.

## Requirement Classification

### Requirements Identified in the Draft SRS and PRD

- Public browsing of published opportunities without registration
- Published-only public search results
- Exclusion of expired opportunities
- Support for explicit no-deadline opportunities
- Student-only opportunity saving with per-student ownership
- Employer ownership and management restrictions
- Pending status for new employer submissions
- Administrator-only approval or rejection
- Protection of CVs and private student information
- Password hashing
- Audit records for important administrative actions
- Backend-only implementation scope

### Proposed Implementation Decisions

These decisions are reasonable implementation conventions but are not explicitly approved SRS requirements:

- Node.js, Express.js, MongoDB, and REST APIs
- JWT-based authentication
- A consistent JSON response envelope
- Modular route, controller, model, middleware, and test structure
- Pagination, search, filtering, and sorting for opportunity listings

The JSON response format will be proposed consistently in API documentation but will not be described as an SRS requirement.

### Unresolved Team Decisions

- Final approval of the Node.js, Express.js, MongoDB, and REST API stack
- JWT token storage and session policy
- Whether student profile fields may be public, employer-visible, or private
- Whether an employer may own or manage more than one organisation
- Organisation verification procedure and authority
- Permitted employer editing fields and moderation states
- Employer organisation registration workflow
- Administrative account provisioning
- Exact deadline timezone and date-format rules
- Final pagination limits and sorting options
- CV upload restrictions versus external CV URL storage
- Production CORS origins
- Email verification and password recovery

## Proposed Backend Structure

- A single Express application entry point and modular route registration
- MongoDB models for users, student profiles, organisations, opportunities, categories, saved opportunities, and audit logs
- Authentication middleware with server-side role and ownership checks. The authentication mechanism and token/session strategy will be finalized after team approval.
- Middleware for validation, authorization, not-found responses, and centralized error handling
- REST endpoints for authentication, profiles, organisations, categories, opportunities, saved opportunities, moderation, analytics, and audit records
- Pagination, search, filtering, and sorting for opportunity listings

## Security and Quality Expectations

- Keep secrets in environment variables and out of Git
- Validate and sanitize incoming data
- Prevent privilege escalation and unauthorized object access
- Protect against common web vulnerabilities
- Use appropriate upload restrictions if CV or document uploads are implemented
- Avoid logging passwords, tokens, and unnecessary sensitive information
- Add focused automated tests for authentication, authorization, public listing, moderation, saved opportunities, and ownership

## Current Repository State

The repository currently contains only the README and initial Git commit. No backend structure or implementation exists, so there is no existing code to preserve or extend.

## Implementation Guardrails

I will not silently convert an unresolved policy into an implemented assumption. When implementation reaches a team decision, I will stop and raise it for review with the relevant options rather than selecting a policy independently.

Before finalizing authentication, token storage and session policy must be documented. Before employer editing is implemented, permitted fields and moderation states must be confirmed. Before verification labels are exposed, an approved verification process must exist.
