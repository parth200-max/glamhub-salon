export type AppointmentRequestStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface DemoAppointmentRequest {
  id: string;
  customerName: string;
  phone: string;
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  status: AppointmentRequestStatus;
  createdAt: string;
  isDemoRecord: true;
}

export const DEMO_APPOINTMENT_REQUESTS: DemoAppointmentRequest[] = [
  {
    id: "REQ-DEMO-101",
    customerName: "Sample Client A",
    phone: "+91 00000 00001",
    serviceId: "balayage",
    serviceName: "Balayage",
    preferredDate: "2026-12-26",
    preferredTime: "12:00 PM – 3:00 PM",
    notes: "Demo record: shoulder-length hair, warm caramel preference.",
    status: "pending",
    createdAt: "2026-12-24T09:15:00Z",
    isDemoRecord: true,
  },
  {
    id: "REQ-DEMO-102",
    customerName: "Sample Client B",
    phone: "+91 00000 00002",
    serviceId: "haircut-men",
    serviceName: "Men's Haircut & Finish",
    preferredDate: "2026-12-26",
    preferredTime: "6:00 PM – 9:00 PM",
    notes: "Demo record: regular trim and styling.",
    status: "confirmed",
    createdAt: "2026-12-24T08:40:00Z",
    isDemoRecord: true,
  },
  {
    id: "REQ-DEMO-103",
    customerName: "Sample Client C",
    phone: "+91 00000 00003",
    serviceId: "hair-botox",
    serviceName: "Hair Botox",
    preferredDate: "2026-12-27",
    preferredTime: "10:00 AM – 12:00 PM",
    notes: "Demo record: frizz-control consultation requested.",
    status: "pending",
    createdAt: "2026-12-24T07:55:00Z",
    isDemoRecord: true,
  },
  {
    id: "REQ-DEMO-104",
    customerName: "Sample Client D",
    phone: "+91 00000 00004",
    serviceId: "manicure",
    serviceName: "Manicure",
    preferredDate: "2026-12-25",
    preferredTime: "3:00 PM – 6:00 PM",
    notes: "Demo record: neutral polish finish.",
    status: "completed",
    createdAt: "2026-12-23T14:20:00Z",
    isDemoRecord: true,
  },
];
