/// <reference types="node" />

import * as dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config({ path: ".env" });

console.log("Seed env DATABASE_URL present:", !!process.env.DATABASE_URL);

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL is missing. Create backend/.env or set the environment variable."
  );
}

// Prisma Client v7 (with the current setup) requires an engine adapter/accelerateUrl
// when constructed in some contexts. Provide the database url as client option.
const prisma = new PrismaClient();

async function main() {
  const department = await prisma.department.upsert({
    where: { id: 1 },
    update: {},
    create: {
      department_name: "Transportation",
      faculty_name: "Logistics",
    },
  });

  await prisma.systemAdmin.upsert({
    where: { email: "deputy.registrar@university.edu" },
    update: {},
    create: {
      full_name: "Dr. Alice Kumar",
      admin_role: "deputy_registrar",
      telephone: "+94112223344",
      email: "deputy.registrar@university.edu",
      password: "ChangeMe123!",
      department_id: department.id,
    },
  });

  await prisma.driver.upsert({
    where: { license_number: "LIC123456" },
    update: {},
    create: {
      full_name: "John Silva",
      telephone: "+94115556677",
      license_number: "LIC123456",
      availability_status: "available",
    },
  });

  await prisma.vehicle.upsert({
    where: { vehicle_number: "UNI-001" },
    update: {},
    create: {
      vehicle_number: "UNI-001",
      vehicle_type: "van",
      capacity: 12,
      availability_status: "available",
    },
  });

  const user = await prisma.user.upsert({
    where: { email: "sara.perera@university.edu" },
    update: {},
    create: {
      full_name: "Sara Perera",
      user_type: "student",
      registration_or_employee_no: "S2026001",
      designation: "Undergraduate",
      telephone: "+94112223333",
      email: "sara.perera@university.edu",
      password: "ChangeMe123!",
      department_id: department.id,
    },
  });

  await prisma.vehicleRequest.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      requester_id: user.id,
      request_type: "official",
      vehicle_nature: "university_owned",
      number_of_persons: 5,
      travel_date_from: new Date("2026-06-01T08:00:00Z"),
      travel_date_to: new Date("2026-06-01T12:00:00Z"),
      required_time_from: "08:00",
      required_time_to: "12:00",
      purpose: "Conference attendance",
      places_to_visit: "Main campus buildings",
      travel_route: "Campus loop",
      distance_type: "short",
      approval_status: "pending",
      allocation_status: "not_allocated",
    },
  });

  console.log("Seed data upserted successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

