
# Plan: Artist Payment Link, Dashboard Verification, and Self-Subscription Fix

## Overview
Three changes are needed:
1. Add a `payment_link` column to the `artists` table so artists can provide where subscription payments should go
2. Verify and fix Artist Dashboard access for owners, admins, and artists
3. Ensure artists don't need to subscribe to themselves on VoidSounds

## Technical Details

### 1. Database Migration
Add a `payment_link` column to the `artists` table:
```sql
ALTER TABLE public.artists ADD COLUMN payment_link text DEFAULT NULL;
```
This stores the artist's UPI ID, Razorpay link, or other payment URL where subscription money is sent.

### 2. Update ArtistManagement Component (`src/components/admin/ArtistManagement.tsx`)
- Add `payment_link` to the Artist interface
- Add a form field for "Payment Link" (e.g., UPI ID like `artist@upi` or a Razorpay/PayPal URL)
- Include `payment_link` in the `artistData` object sent on create/update
- Show the payment link in the artist list as a small indicator

### 3. Update VoidSounds Subscription Modal (`src/pages/VoidSounds.tsx`)
- Fetch `payment_link` from the artist data (already fetching `*`)
- Add `payment_link` to the Artist interface
- In the subscription modal, if the artist has a `payment_link`, show a "Pay via Artist's Link" button that opens their payment link in a new tab before confirming the subscription
- The self-subscription skip (`isOwnArtist`) is already implemented -- will verify it works correctly

### 4. Verify Artist Dashboard Access (`src/pages/ArtistDashboard.tsx`)
- The current logic checks for owner tier, admin/artist roles, and linked artist accounts
- Will trace through the code to ensure all three user types (owner, admin, artist) can properly access and see tracks
- The `fetchTracksWithRoles` function already handles different permission levels -- will verify the RLS policies allow the queries to succeed

### Files to Change
- **New migration**: Add `payment_link` column to `artists` table
- **`src/components/admin/ArtistManagement.tsx`**: Add payment link form field and state
- **`src/pages/VoidSounds.tsx`**: Show artist payment link in subscribe modal
- **`src/pages/ArtistDashboard.tsx`**: Verify access logic (fix if needed)
