import { sql } from "drizzle-orm";
import { sqliteTable, text, integer, index, int } from "drizzle-orm/sqlite-core";
import {
  ASSET_CATEGORY_VALUES,
  ASSET_STATUS_VALUES,
} from "@/src/lib/patrimonio";

export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" })
    .default(false)
    .notNull(),
  image: text("image"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  role: text("role").notNull().default("user"),

  // Campos do Plugin Admin
  banned: integer("banned", { mode: "boolean" }).default(false),
  banReason: text("ban_reason"),
  banExpires: integer("ban_expires", { mode: "timestamp_ms" }),
});

export const session = sqliteTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" })
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    // Campo do Plugin Admin
    impersonatedBy: text("impersonated_by"),
  },
  (table) => [index("session_userId_idx").on(table.userId)],
);

export const account = sqliteTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: integer("access_token_expires_at", {
      mode: "timestamp_ms",
    }),
    refreshTokenExpiresAt: integer("refresh_token_expires_at", {
      mode: "timestamp_ms",
    }),
    scope: text("scope"),
    password: text("password"),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" })
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("account_userId_idx").on(table.userId)],
);

export const verification = sqliteTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);

export const reservations = sqliteTable('reservations', {
  id: text("id").primaryKey(),
  author: text("author").notNull(),
  departament: text('departament').notNull(),
  date: text("date").notNull(),
  startAt: text('startAt').notNull(),
  endAt: text("endAt").notNull(),
  reason: text("reason").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
})

export const supplies = sqliteTable('supplies', {
  id: text("id").primaryKey(),
  name: text('name').notNull(),
  school: text('school').notNull(),
  category: text('category').notNull(),
  quantity: int('quantity').notNull(),
  measure: text('measure').notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  userId: text('user_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade', onUpdate: 'cascade' })
});

export const suppliesLog = sqliteTable('supplies_log', {
  id: text("id").primaryKey(),
  supplyId: text('supply_id')
    .notNull()
    .references(() => supplies.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  mov_type: text('mov_type').notNull(),
  school: text('school').notNull(),
  quantity: int('quantity').notNull(),
  observation: text('observation'),
  userId: text('user_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
})


export const timesheet = sqliteTable('timesheet', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  date: text('date').notNull(),
  timeIn: text('time_in'),
  timeOut: text('time_out'),
  breakStart: text('break_start'),
  breakEnd: text('break_end'),
  totalHours: text('total_hours'),
  reason: text('reason').notNull(),
  justification: text('justification'),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
})


export const schools = sqliteTable('schools', {
  id: text('id').primaryKey().unique(),
  name: text('name').notNull(),
})

export const rooms = sqliteTable('rooms', {
  id: text('id').primaryKey().unique(),
  name: text('name').notNull(),
  schoolId: text('school_id').notNull().references(() => schools.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
})

export const assets = sqliteTable('assets', {
  id: text('id').primaryKey().unique(),
  description: text('description').notNull(),
  tag: text('tag').notNull(),
  category: text('category', { enum: ASSET_CATEGORY_VALUES }).notNull(),
  status: text('status', { enum: ASSET_STATUS_VALUES }).notNull().default('ATIVO'),
  roomId: text('room_id').notNull().references(() => rooms.id, { onDelete: 'set null', onUpdate: 'cascade' }),
})

