export type VehicleInput = {
  brand: string;
  model: string;
  year: number;
  countryCode: string;
  owner: string;
  unitLabel: string;
  published: boolean;
  sortOrder: number;
  overview: string;
  legacy: string;
  note: string;
  origin: string;
  manufacturer: string;
  vehicleType: string;
  bodyStyle: string;
  seats: string;
  drivetrain: string;
  engine: string;
  displacement: string;
  power: string;
  transmission: string;
  production: string;
  wheelbase: string;
  height: string;
  weight: string;
  topSpeed: string;
};

export type Vehicle = VehicleInput & {
  id: string;
  slug: string;
  photoPath: string | null;
  brandLogoPath: string | null;
  createdAt: string;
  updatedAt: string;
};

export type SheetData = VehicleInput & {
  photoUrl: string | null;
  brandLogoUrl: string | null;
};

export type ActionState = {
  error?: string;
  ok?: string;
  details?: string[];
} | null;

export type Settings = {
  eventTitle: string;
  eventSubtitle: string;
  eventPlace: string;
  eventDate: string;
  votingOpen: boolean;
  showResults: boolean;
  eventCode: string;
};

export function mediaUrl(filename: string | null | undefined): string | null {
  if (!filename) return null;
  return `/api/media/${encodeURIComponent(filename)}`;
}

export function toSheetData(vehicle: Vehicle): SheetData {
  return {
    ...vehicle,
    photoUrl: mediaUrl(vehicle.photoPath),
    brandLogoUrl: mediaUrl(vehicle.brandLogoPath),
  };
}
