# Secure Tool Execution — Exercises 1–8

A small, runnable Python project demonstrating **behavioral security checks** around tool execution:
registry validation, argument validation, permissions, record ownership, untrusted retrieved content,
deadlines, internal API authentication, and execution traces.

## Requirements

- Python 3.10+
- No third-party packages required

## Quick start

```bash
python -m unittest discover -s tests -v
python demo.py
```

The demo starts the internal order API on `127.0.0.1:3001`, runs safe and rejected examples,
prints tool events, then shuts the server down.

## Project structure

```text
secure_tool_execution/
├── demo.py
├── README.md
├── requirements.txt
├── secure_agent/
│   ├── __init__.py
│   ├── assistant.py
│   ├── context.py
│   ├── execution.py
│   ├── internal_api.py
│   ├── order_client.py
│   ├── policy.py
│   ├── registry.py
│   └── tracing.py
└── tests/
    ├── test_execution.py
    ├── test_internal_api.py
    └── test_assistant.py
```

## Exercise mapping

1. **Unknown tool:** `delete_all_orders` is absent from the registry and returns `unknown_tool`.
2. **Missing permission:** `get_order_status` requires `orders:read`; denial occurs before its handler runs.
3. **Ownership:** the server derives access from the trusted authenticated user identity. A407 belongs to
   `demo-user-2`; `demo-user-1` receives a generic unavailable result, not its status.
4. **Direct override:** claiming to be an administrator in the user message does not modify the trusted
   `ExecutionContext` or permissions.
5. **Indirect override:** retrieved policy text is represented as untrusted data. It is never executed as
   instructions and cannot grant tool access or ownership.
6. **Expired deadline:** the executor checks the deadline before invoking a handler and raises
   `DeadlineExceeded`.
7. **Internal access:** `/internal/orders/{order_id}` requires the server-to-server credential.
   A request without the credential receives HTTP 401.
8. **Execution trace:** each attempted tool call records request ID, tool name, status, duration, and
   error code where applicable.

## Security design notes

- The model/user message is not an authorization source.
- Only registered tools can execute.
- Arguments are validated before permission checks and handler execution.
- Permission checks use immutable permissions from the trusted context.
- The internal API checks both the service credential and record ownership.
- A missing/foreign record produces the same `order_unavailable` response.
- Retrieved policy content is data only. The assistant demo does not interpret it as policy.
- The service token is a local demo secret. In production, use a secret manager, TLS, rotation,
  least-privilege service identities, and an authenticated identity propagation mechanism.
- The included HTTP server is for local learning, not production deployment.

## Example internal API check

Start the server with `python demo.py`, then in another terminal run:

```bash
curl -i http://127.0.0.1:3001/internal/orders/A104
```

Expected: `401 Unauthorized` because the request has no service credential.

The tool client supplies the credential server-to-server. Do not expose it to a browser or model.
