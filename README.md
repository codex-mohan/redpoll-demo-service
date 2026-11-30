# shipment-tracker

A small shipment tracking service. It reads the shipment payload from the
provider and renders it in the tracker.

## Layout

| Path | Purpose |
| --- | --- |
| `src/shipments.js` | The only consumer of the provider payload |
| `test/` | Unit tests for the consumer |
| `provider/` | Pinned provider payloads, one per provider release |
| `contract/` | Runs the consumer expectation against the pinned release |
| `redpoll.profile.json` | The checks this repository declares to Redpoll |

## CI

`npm test` then `node contract/check.mjs`. The contract job fails when the pinned
provider release drops a field the consumer reads.

## Provider releases

`contract/versions.json` selects the provider release the service is pinned to.
Bumping it is a dependency change like any other, and CI is what tells you the
consumer broke.
