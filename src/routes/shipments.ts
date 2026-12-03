const shipments: Record<string, string> = {
  "PCL-1001": "in_transit",
  "PCL-1002": "delivered",
};

export function shipmentStatus(id: string): string {
  const status = shipments[id];
  if (!status) {
    return "Not found.";
  }
  return `Shipment ${id} is ${status.replaceAll("_", " ")}.`;
}
