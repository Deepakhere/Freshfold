/*
  # Fix Bookings RLS Policies

  ## Summary
  Replaces the overly permissive RLS policies on the bookings table with
  restrictive, meaningful rules.

  ## Changes

  ### Dropped Policies
  - "Anyone can create a booking" (WITH CHECK (true) — always true, bypasses RLS)
  - "Users can view their own bookings" (USING (true) — exposes all rows to everyone)

  ### New Policies
  1. INSERT for anon/authenticated:
     - Enforces `status = 'pending'` so users cannot self-confirm or manipulate booking status
     - Enforces `total_items > 0` so empty bookings cannot be submitted
     - Enforces non-empty required text fields at the policy level

  2. SELECT only for authenticated role (admin/service access):
     - Public/anon users have no read access to the bookings table
     - Booking confirmation data is derived from form state, not a re-query

  ## Security Notes
  - Anon users can submit new bookings but cannot read, update, or delete any rows
  - Authenticated (admin) users can read all bookings
  - The status field is locked to 'pending' on insert, preventing privilege escalation
*/

DROP POLICY IF EXISTS "Anyone can create a booking" ON bookings;
DROP POLICY IF EXISTS "Users can view their own bookings" ON bookings;

CREATE POLICY "Anon can insert pending bookings only"
  ON bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'pending'
    AND total_items > 0
    AND length(trim(name)) > 0
    AND length(trim(email)) > 0
    AND length(trim(phone)) > 0
  );

CREATE POLICY "Authenticated users can read all bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (true);
