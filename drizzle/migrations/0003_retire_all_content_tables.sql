DROP FUNCTION IF EXISTS public.hidden_portfolio_event_keys();

DO $$
DECLARE
  t record;
  p record;
BEGIN
  FOR t IN
    SELECT c.relname
    FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind = 'r'
      AND c.relname NOT LIKE '\_\_%'
      AND coalesce(obj_description(c.oid, 'pg_class'), '') NOT LIKE 'DEPRECATED%'
  LOOP
    FOR p IN SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = t.relname LOOP
      EXECUTE format('DROP POLICY %I ON public.%I', p.policyname, t.relname);
    END LOOP;
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.relname);
    EXECUTE format('REVOKE ALL ON public.%I FROM anon, authenticated, PUBLIC', t.relname);
    EXECUTE format('COMMENT ON TABLE public.%I IS %L', t.relname, 'DEPRECATED: no longer used by the app (all content is embedded in the site)');
  END LOOP;
END $$;