# API
Mock JSON endpoints: `POST /api/order-requests`, `POST /api/newsletter`, and `POST /api/stock-notifications`. Zod validates requests; honeypots reject bot-like payloads; responses explicitly state mock mode. Add rate limiting, persistence, provider authentication, idempotency, and transactional email before production collection.
