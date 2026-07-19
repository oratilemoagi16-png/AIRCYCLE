export type Role =
  | "admin"
  | "ops_manager"
  | "pilot"
  | "client"
  | "viewer"
  | "compliance";

export type DroneStatus =
  | "airborne"
  | "standby"
  | "charging"
  | "maintenance"
  | "offline"
  | "alert";

export type MissionStatus =
  | "planned"
  | "in_progress"
  | "paused"
  | "completed"
  | "aborted";

export type AlertSeverity = "info" | "warning" | "critical";

export interface Coordinate {
  lat: number;
  lon: number;
}

export interface Telemetry {
  altitudeMeters: number;
  speedMs: number;
  heading: number;
  batteryPercent: number;
  signalDbm: number;
  gpsSats: number;
  windSpeedMs?: number;
  windDirection?: number;
  temperature?: number;
}

export interface Drone {
  id: string;
  serial: string;
  model: string;
  status: DroneStatus;
  location: Coordinate;
  telemetry: Telemetry;
  missionId?: string;
  pilotId?: string;
  streamPath?: string;
}

export interface Pilot {
  id: string;
  name: string;
  role: Role;
  certs: string[];
  flightHours: number;
  status: "online" | "offline" | "flying";
}

export interface Mission {
  id: string;
  name: string;
  client?: string;
  start: Date;
  end?: Date;
  status: MissionStatus;
  pilotId?: string;
  droneId?: string;
  waypoints: Coordinate[];
  geojson?: unknown;
}

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  timestamp: Date;
  droneId?: string;
  missionId?: string;
}

export interface FleetKpi {
  label: string;
  value: string;
  unit?: string;
  change?: string;
  trend: "up" | "down" | "neutral";
}

export interface StatusCount {
  status: string;
  count: number;
  color?: string;
}

export interface ActivityPoint {
  time: string;
  flights: number;
  distanceKm: number;
}

export interface Weather {
  condition: string;
  tempC: number;
  windMs: number;
  windDir: string;
  visibilityKm: number;
  humidity: number;
  advisory?: string;
}

export interface SuiteApp {
  id: string;
  name: string;
  href: string;
  icon: string;
  status: "ready" | "beta" | "offline";
}
