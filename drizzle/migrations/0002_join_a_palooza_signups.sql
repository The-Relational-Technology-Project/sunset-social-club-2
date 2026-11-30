CREATE TABLE public.joinapalooza_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  organization text NOT NULL,
  email text NOT NULL,
  links text,
  notes text,
  ip_hash text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.joinapalooza_signups TO service_role;
ALTER TABLE public.joinapalooza_signups ENABLE ROW LEVEL SECURITY;