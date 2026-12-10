// import { PrismaClient } from "@/generated/prisma/client";
// import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
// import "dotenv/config";
// const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
// // const adapter = new PrismaBetterSqlite3({ url: env("DATABASE_URL") });

// const globalForPrisma = global as unknown as {
//   prisma: PrismaClient;
// };

// const db =
//   globalForPrisma.prisma ||
//   new PrismaClient({
//     adapter,
//   });

// if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

// export default db;

import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const db = new PrismaClient({ adapter });

export default db;
