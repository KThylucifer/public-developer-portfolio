# Krisheiv Datta — Developer Portfolio

Business Analytics & AI undergraduate at KIIT University, with approximately three years of digital project and industry experience. Interested in full-stack development, business systems and applied automation.

**Portfolio:** [servia.co.in/work](https://servia.co.in/work) · **LinkedIn:** [Krisheiv Datta](https://www.linkedin.com/in/krisheiv/)

## Selected projects

| Project | Scope | Status |
|---|---|---|
| Servia Operations | Internal operations portal, CRM, lead register, personnel workflows and role-based access | Private internal system; ongoing development |
| BISS Research Platform | Research survey and experiment engine, randomized scenarios, session recovery and structured exports | Private research project |
| SHS Online | E-commerce, multi-vendor marketplace and procurement platform redevelopment work | Project work |
| SN Educare | Website and digital project delivery | Client engagement |
| SURYA-I | Website and digital project delivery | Client engagement |

### Servia Operations

**Technologies:** Next.js, React, TypeScript, Supabase (PostgreSQL/Auth), Cloudflare and Google Cloud Run.

- Internal workflows for lead intake, qualification, personnel and client operations.
- Role-based access and database-level access controls.
- Separation of browser, application and data layers.

```mermaid
flowchart LR
    A[Browser] --> B[Cloudflare]
    B --> C[Next.js application / Cloud Run]
    C --> D[Supabase Auth and PostgreSQL]
```

### BISS Research Platform

**Technologies:** TypeScript, Cloudflare Workers, Supabase PostgreSQL.

- Reusable pilot and four-condition experiment workflows.
- Randomized scenario presentation and session/resume handling.
- Server-side validation and controlled research-data export.

```mermaid
flowchart LR
    A[Participant browser] --> B[Worker: session and experiment engine]
    B --> C[PostgreSQL research database]
    D[Authorized researcher] --> E[Export API]
    E --> C
```

The diagrams are simplified conceptual views, not deployment instructions or complete production architecture.

## Development areas

Responsive and SEO-friendly websites, CMS, e-commerce and marketplace workflows, CRM, ERP and HRMS modules, internal dashboards, research systems, APIs, database-backed applications and automation. These are areas of capability and interest, not a claim that every category has been deployed as a client project.

## Public demonstration

See [demo/](demo/) for a small, newly prepared, AI-assisted example of an approval workflow with an HTTP API, browser interface, input validation, state transitions and automated tests. It uses fictional records and is independent of the private production projects. It is provided for review and learning, not as evidence of previously completed independent work.

Run locally using Node.js 20 or later:

```sh
cd demo
npm test
npm start
```

Open `http://localhost:3000`.

## Confidentiality

Production repositories remain private. No client source code, credentials, actual records or internal configuration are included in this portfolio. For additional work samples, see the portfolio linked above.
