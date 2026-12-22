-- The newsletter slice's account side: whether each person subscribed from
-- the sign-up box or Account settings. Null means they never chose. Run after
-- the file that creates public.profiles. Idempotent.
alter table public.profiles add column if not exists newsletter boolean;
