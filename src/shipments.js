/**
 * Shipment tracking consumer.
 *
 * The provider returns a shipment payload. This module is the only place that
 * reads it, so an upstream field change surfaces here first.
 */

/** The lifecycle field the tracker renders. */
export const readState = (shipment) => shipment.state;

/** Human label for a shipment row. */
export function describeShipment(shipment) {
  const state = readState(shipment);
  return {
    state,
    label:
      state === "in_transit"
        ? "In transit"
        : state === "delivered"
          ? "Delivered"
          : "Unknown",
  };
}
