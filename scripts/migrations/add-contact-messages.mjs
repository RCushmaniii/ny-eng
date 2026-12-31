#!/usr/bin/env node
/**
 * Migration: create contact_messages table in Neon
 *
 * Holds every message sent through the contact form (api/contact/submit.ts).
 * The message is saved before the email goes out, so an email that fails never
 * costs an inquiry: rows with notified_at IS NULL were saved but not emailed.
 *
 * Run this BEFORE deploying the API that writes to it. It only adds a table, so
 * the live site is unaffected.
 *
 * Usage:
 *   node --env-file=.env scripts/migrations/add-contact-messages.mjs
 *
 * Idempotent — safe to run multiple times.
 */

import { neon } from "@neondatabase/serverless";

const POSTGRES_URL = process.env.POSTGRES_URL;

if (!POSTGRES_URL) {
  console.error("ERROR: POSTGRES_URL is not set in the environment.");
  console.error("Run with: node --env-file=.env scripts/migrations/add-contact-messages.mjs");
  process.exit(1);
}

const sql = neon(POSTGRES_URL);

await sql`
  CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    suspected_spam BOOLEAN NOT NULL DEFAULT FALSE,
    notified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )
`;
await sql`
  CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON contact_messages(created_at DESC)
`;

const columns = await sql`
  SELECT column_name FROM information_schema.columns
  WHERE table_name = 'contact_messages' ORDER BY ordinal_position
`;
console.log(`contact_messages is ready: ${columns.map((c) => c.column_name).join(", ")}`);
