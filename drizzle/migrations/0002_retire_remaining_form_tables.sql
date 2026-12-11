DROP FUNCTION IF EXISTS public.cek_donasi_bibit(text);
DROP FUNCTION IF EXISTS public.peringkat_donasi_bibit(integer);
DROP FUNCTION IF EXISTS public.ringkasan_donasi_bibit();

DO $$
DECLARE
  t text;
  p record;
BEGIN
  FOREACH t IN ARRAY ARRAY['lomba_pendaftaran','donasi_bibit','yearbook_photo_submissions'] LOOP
    FOR p IN SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = t LOOP
      EXECUTE format('DROP POLICY %I ON public.%I', p.policyname, t);
    END LOOP;
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON public.%I FROM anon, authenticated, PUBLIC', t);
    EXECUTE format('COMMENT ON TABLE public.%I IS %L', t, 'DEPRECATED: no longer used by the app (the form is sent through WhatsApp only)');
  END LOOP;
END $$;