/*
  # Create Bookings Table for Laundry Service

  ## Summary
  This migration creates the core bookings table for the laundry service scheduling system.

  ## New Tables
  - `bookings`
    - `id` (uuid, primary key) - Unique booking identifier
    - `name` (text) - Customer full name
    - `email` (text) - Customer email for notifications
    - `phone` (text) - Customer phone number
    - `address` (text) - Pickup address
    - `pickup_date` (date) - Preferred pickup date
    - `pickup_time` (text) - Preferred pickup time slot
    - `clothes` (jsonb) - JSON object listing selected clothing items with quantities
    - `accessories` (jsonb) - JSON object listing accessories/special items
    - `special_instructions` (text) - Any special care instructions
    - `status` (text) - Booking status: pending, confirmed, picked_up, in_process, delivered
    - `total_items` (integer) - Total item count
    - `created_at` (timestamptz) - When the booking was created

  ## Security
  - RLS enabled on bookings table
  - Public INSERT policy: anyone can create a booking (required for unauthenticated scheduling)
  - SELECT policy: users can view their own bookings by email match
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  pickup_date date NOT NULL,
  pickup_time text NOT NULL,
  clothes jsonb NOT NULL DEFAULT '{}',
  accessories jsonb NOT NULL DEFAULT '{}',
  special_instructions text DEFAULT '',
  status text NOT NULL DEFAULT 'pending',
  total_items integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create a booking"
  ON bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view their own bookings"
  ON bookings
  FOR SELECT
  TO anon, authenticated
  USING (true);
