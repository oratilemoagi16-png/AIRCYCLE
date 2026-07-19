import {
  Alert,
  Drone,
  Mission,
  Pilot,
  FleetKpi,
  StatusCount,
  ActivityPoint,
  Weather,
  SuiteApp,
} from "./types";

export const baseLocation = { lat: -26.2041, lon: 28.0473 }; // Johannesburg

export const drones: Drone[] = [
  {
    id: "drn-01",
    serial: "SN-DJI-001",
    model: "DJI Matrice 350 RTK",
    status: "airborne",
    location: { lat: -26.195, lon: 28.055 },
    telemetry: {
      altitudeMeters: 120,
      speedMs: 12.5,
      heading: 45,
      batteryPercent: 78,
      signalDbm: -62,
      gpsSats: 14,
      windSpeedMs: 4.2,
      windDirection: 120,
      temperature: 22,
    },
    missionId: "msn-01",
    pilotId: "plt-01",
    streamPath: "live/drn-01",
  },
  {
    id: "drn-02",
    serial: "SN-DJI-002",
    model: "DJI Mavic 3 Enterprise",
    status: "airborne",
    location: { lat: -26.21, lon: 28.04 },
    telemetry: {
      altitudeMeters: 85,
      speedMs: 8.3,
      heading: 190,
      batteryPercent: 34,
      signalDbm: -71,
      gpsSats: 11,
      windSpeedMs: 3.8,
      windDirection: 90,
      temperature: 21,
    },
    missionId: "msn-02",
    pilotId: "plt-02",
    streamPath: "live/drn-02",
  },
  {
    id: "drn-03",
    serial: "SN-DJI-003",
    model: "DJI Mini 4 Pro",
    status: "standby",
    location: { lat: -26.198, lon: 28.035 },
    telemetry: {
      altitudeMeters: 0,
      speedMs: 0,
      heading: 0,
      batteryPercent: 96,
      signalDbm: -55,
      gpsSats: 12,
      windSpeedMs: 2.1,
      windDirection: 45,
      temperature: 23,
    },
    pilotId: "plt-01",
  },
  {
    id: "drn-04",
    serial: "SN-DJI-004",
    model: "DJI Matrice 30T",
    status: "maintenance",
    location: { lat: -26.205, lon: 28.06 },
    telemetry: {
      altitudeMeters: 0,
      speedMs: 0,
      heading: 0,
      batteryPercent: 0,
      signalDbm: 0,
      gpsSats: 0,
    },
  },
  {
    id: "drn-05",
    serial: "SN-DJI-005",
    model: "DJI Mavic 3T",
    status: "charging",
    location: { lat: -26.215, lon: 28.065 },
    telemetry: {
      altitudeMeters: 0,
      speedMs: 0,
      heading: 0,
      batteryPercent: 42,
      signalDbm: -88,
      gpsSats: 0,
    },
  },
];

export const pilots: Pilot[] = [
  {
    id: "plt-01",
    name: "Kabelo Mokoena",
    role: "pilot",
    certs: ["RPL", "BVLOS", "Night"],
    flightHours: 1240,
    status: "flying",
  },
  {
    id: "plt-02",
    name: "Sipho Naidoo",
    role: "pilot",
    certs: ["RPL", "VLOS"],
    flightHours: 680,
    status: "flying",
  },
  {
    id: "plt-03",
    name: "Amanda du Preez",
    role: "ops_manager",
    certs: ["RPL", "BVLOS", "Instructor"],
    flightHours: 2100,
    status: "online",
  },
];

export const missions: Mission[] = [
  {
    id: "msn-01",
    name: "High-volt line inspection A23",
    client: "Eskom Holdings",
    start: new Date(Date.now() - 1000 * 60 * 12),
    status: "in_progress",
    pilotId: "plt-01",
    droneId: "drn-01",
    waypoints: [
      { lat: -26.195, lon: 28.055 },
      { lat: -26.19, lon: 28.06 },
      { lat: -26.185, lon: 28.065 },
    ],
  },
  {
    id: "msn-02",
    name: "Security sweep — Sandton precinct",
    client: "SecureOps SA",
    start: new Date(Date.now() - 1000 * 60 * 45),
    status: "in_progress",
    pilotId: "plt-02",
    droneId: "drn-02",
    waypoints: [
      { lat: -26.21, lon: 28.04 },
      { lat: -26.215, lon: 28.045 },
      { lat: -26.21, lon: 28.05 },
    ],
  },
  {
    id: "msn-03",
    name: "Mine stockpile photogrammetry",
    client: "Northam Platinum",
    start: new Date(Date.now() + 1000 * 60 * 60 * 2),
    status: "planned",
    pilotId: "plt-03",
    droneId: "drn-03",
    waypoints: [
      { lat: -26.198, lon: 28.035 },
      { lat: -26.2, lon: 28.038 },
      { lat: -26.202, lon: 28.032 },
    ],
  },
];

export const alerts: Alert[] = [
  {
    id: "alt-01",
    severity: "warning",
    title: "Low battery",
    message: "SN-DJI-002 battery at 34% — RTB recommended.",
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
    droneId: "drn-02",
    missionId: "msn-02",
  },
  {
    id: "alt-02",
    severity: "critical",
    title: "Geofence breach risk",
    message: "SN-DJI-001 approaching restricted airspace CTA east.",
    timestamp: new Date(Date.now() - 1000 * 60 * 8),
    droneId: "drn-01",
    missionId: "msn-01",
  },
  {
    id: "alt-03",
    severity: "info",
    title: "Maintenance due",
    message: "SN-DJI-004 100h inspection due in 3 days.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    droneId: "drn-04",
  },
];

export const kpis: FleetKpi[] = [
  { label: "Active Drones", value: "2", unit: "/ 5", change: "+1", trend: "up" },
  { label: "Active Missions", value: "2", unit: "/ 3", change: "0", trend: "neutral" },
  { label: "Pilots Online", value: "3", unit: "/ 3", change: "+1", trend: "up" },
  { label: "System Health", value: "98.4", unit: "%", change: "-0.2", trend: "down" },
];

export const statusCounts: StatusCount[] = [
  { status: "Airborne", count: 2, color: "#00c2ff" },
  { status: "Standby", count: 1, color: "#d4a843" },
  { status: "Charging", count: 1, color: "#4a9e5c" },
  { status: "Maintenance", count: 1, color: "#d71921" },
];

export const activityData: ActivityPoint[] = [
  { time: "00:00", flights: 0, distanceKm: 0 },
  { time: "04:00", flights: 1, distanceKm: 12 },
  { time: "08:00", flights: 3, distanceKm: 58 },
  { time: "12:00", flights: 5, distanceKm: 124 },
  { time: "16:00", flights: 4, distanceKm: 98 },
  { time: "20:00", flights: 2, distanceKm: 41 },
  { time: "23:59", flights: 1, distanceKm: 18 },
];

export const weather: Weather = {
  condition: "Clear",
  tempC: 22,
  windMs: 4.2,
  windDir: "SE",
  visibilityKm: 10,
  humidity: 42,
  advisory: "Good for VLOS/BVLOS ops. Gusts to 7 m/s after 15:00.",
};

export const suiteApps: SuiteApp[] = [
  { id: "skydra", name: "Skydra", href: "https://skydra.local", icon: "Plane", status: "ready" },
  { id: "pinpoint", name: "Pinpoint", href: "https://pinpoint.local", icon: "Scan", status: "beta" },
  { id: "aerovault", name: "AeroVault", href: "https://aerovault.local", icon: "Database", status: "ready" },
  { id: "webodm", name: "WebODM", href: "https://webodm.local", icon: "Layers", status: "ready" },
  { id: "cesium", name: "Atlas", href: "https://atlas.local", icon: "Globe", status: "beta" },
  { id: "opscommand", name: "DroneOpsCommand", href: "https://command.local", icon: "Terminal", status: "beta" },
];

export const geofence = {
  type: "Feature" as const,
  properties: { name: "Restricted airspace CTA" },
  geometry: {
    type: "Polygon" as const,
    coordinates: [
      [
        [28.075, -26.18],
        [28.085, -26.18],
        [28.085, -26.17],
        [28.075, -26.17],
        [28.075, -26.18],
      ],
    ],
  },
};
