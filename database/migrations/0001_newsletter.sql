-- LGC Newsletter Platform
-- Migration: 0001_newsletter
-- Applied to the isolated Neon branch: newsletter-preview
-- This migration is intentionally additive and does not modify contact-form data.

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  first_name text,
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'active', 'unsubscribed', 'bounced', 'complained')),
  consent_text text NOT NULL,
  consent_source text NOT NULL DEFAULT 'website-footer',
  consented_at timestamptz NOT NULL DEFAULT now(),
  confirmation_token_hash text,
  confirmation_expires_at timestamptz,
  confirmed_at timestamptz,
  unsubscribe_token_hash text NOT NULL,
  unsubscribed_at timestamptz,
  confirmation_sent_at timestamptz,
  confirmation_send_count integer NOT NULL DEFAULT 0
    CHECK (confirmation_send_count >= 0),
  last_sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT newsletter_subscribers_email_lowercase CHECK (email = lower(email))
);

CREATE UNIQUE INDEX IF NOT EXISTS newsletter_subscribers_email_unique
  ON public.newsletter_subscribers (email);

CREATE UNIQUE INDEX IF NOT EXISTS newsletter_subscribers_confirmation_token_unique
  ON public.newsletter_subscribers (confirmation_token_hash)
  WHERE confirmation_token_hash IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS newsletter_subscribers_unsubscribe_token_unique
  ON public.newsletter_subscribers (unsubscribe_token_hash);

CREATE INDEX IF NOT EXISTS newsletter_subscribers_status_created_idx
  ON public.newsletter_subscribers (status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.newsletter_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  subject text NOT NULL,
  preview_text text,
  html_content text NOT NULL,
  text_content text NOT NULL,
  status text NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'scheduled', 'sending', 'sent', 'failed', 'cancelled')),
  scheduled_at timestamptz,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS newsletter_campaigns_status_created_idx
  ON public.newsletter_campaigns (status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.newsletter_deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL REFERENCES public.newsletter_campaigns(id) ON DELETE CASCADE,
  subscriber_id uuid NOT NULL REFERENCES public.newsletter_subscribers(id) ON DELETE RESTRICT,
  status text NOT NULL DEFAULT 'queued'
    CHECK (status IN ('queued', 'sent', 'delivered', 'bounced', 'complained', 'failed')),
  resend_email_id text,
  error_message text,
  sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (campaign_id, subscriber_id)
);

CREATE INDEX IF NOT EXISTS newsletter_deliveries_campaign_status_idx
  ON public.newsletter_deliveries (campaign_id, status);

CREATE INDEX IF NOT EXISTS newsletter_deliveries_resend_email_id_idx
  ON public.newsletter_deliveries (resend_email_id)
  WHERE resend_email_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.newsletter_webhook_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resend_event_id text NOT NULL UNIQUE,
  event_type text NOT NULL,
  payload jsonb NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz
);
