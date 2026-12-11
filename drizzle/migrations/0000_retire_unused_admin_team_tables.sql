DROP POLICY IF EXISTS "Team members manage team documents" ON storage.objects;
DROP TRIGGER IF EXISTS on_auth_user_confirmed_grant_admin ON auth.users;
DROP FUNCTION IF EXISTS public.grant_allowlisted_admin();
DROP FUNCTION IF EXISTS public.create_team_worksheet_backup();
DROP FUNCTION IF EXISTS public.restore_team_worksheet_backup(jsonb);
DROP FUNCTION IF EXISTS public.team_worksheet_snapshot(text);
DROP FUNCTION IF EXISTS public.open_team_client_package(text);

DO $$
DECLARE
  t text;
  p record;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'team_certificates','team_events','team_kpis','team_payroll','team_private_details','team_tasks',
    'team_people','team_documents','team_messages','team_base_prices','team_client_packages',
    'team_worksheet_backups','team_worksheet_settings','team_access_roles','team_members',
    'admin_allowlist','site_settings','profiles','ggs_booking_hits','ggs_cms','ggs_sales','raksa_titik_sampah'
  ] LOOP
    FOR p IN SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = t LOOP
      EXECUTE format('DROP POLICY %I ON public.%I', p.policyname, t);
    END LOOP;
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON public.%I FROM anon, authenticated, PUBLIC', t);
    EXECUTE format('COMMENT ON TABLE public.%I IS %L', t, 'DEPRECATED: no longer used by the app (admin CMS and team workspace were removed)');
  END LOOP;
END $$;

DROP FUNCTION IF EXISTS public.is_team_manager();