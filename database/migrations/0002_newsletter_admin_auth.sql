-- LGC Newsletter Platform: one-time administrator sign-in links.
CREATE TABLE IF NOT EXISTS public.newsletter_admin_login_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS newsletter_admin_login_tokens_created_idx
  ON public.newsletter_admin_login_tokens (email, created_at DESC);
