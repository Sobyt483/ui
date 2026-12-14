## Local Development Setup

Run the commands from the repository root:

```bash
pnpm install
pnpm --filter @platform-mesh/marketplace-ui start
```

The application expects a `pm-content-configuration.json` to be served (used by the Luigi shell to discover this microfrontend).

---

## Updating GraphQL Schemas

The application merges schemas from two endpoints. To refresh them:

```bash
./scripts/fetch-schemas.sh <your-bearer-token>
```

The merged schema is written to `schemas/schema.graphql`.

---

<p align="center"><img alt="Bundesministerium für Wirtschaft und Energie (BMWE)-EU funding logo" src="https://apeirora.eu/assets/img/BMWK-EU.png" width="400"/></p>
