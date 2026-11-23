# Setup Guide: dipeshdev.site

This document guides you through setting up environment variables, database services, and external integrations.

---

## 1. Supabase Visitor Counter

The portfolio includes an anonymous visitor counter powered by Supabase.

### SQL Setup
In your Supabase SQL Editor, run:

```sql
create table public.visitors (
  id uuid primary key,
  first_seen timestamptz not null default now()
);

alter table public.visitors enable row level security;

create or replace function public.register_visit(p_id uuid)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.visitors (id) values (p_id)
  on conflict (id) do nothing;
  return (select count(*) from public.visitors);
end $$;

create or replace function public.visitor_count()
returns bigint
language sql
security definer
set search_path = public
as $$
  select count(*) from public.visitors;
$$;

revoke all on function public.register_visit(uuid), public.visitor_count() from public, anon, authenticated;
grant execute on function public.register_visit(uuid), public.visitor_count() to service_role;
```

### Environment Variables
Add to `.env.local` or Vercel:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

*Graceful degradation:* If variables are missing, the counter displays `VISITORS —` without breaking the build.

---

## 2. GitHub Contribution Graph

The GitHub activity graph fetches your last 36 weeks of contributions directly from the GitHub GraphQL API.

### Environment Variable
Create a personal access token (classic or fine-grained with read access to public user data) and set:
```env
GITHUB_TOKEN=ghp_your_token_here
```

*Graceful degradation:* If `GITHUB_TOKEN` is unset or fails, the graph is hidden and the `GitHub ↗` link button remains visible.

---

## 3. Giscus Blog Comments

Blog comments are powered by [Giscus](https://giscus.app) on GitHub Discussions.

1. Ensure the repo is public and Discussions are enabled.
2. Install the Giscus app on your repo.
3. Configure settings on giscus.app and obtain:
```env
NEXT_PUBLIC_GISCUS_REPO=dipesh4036/portfolio
NEXT_PUBLIC_GISCUS_REPO_ID=your-repo-id
NEXT_PUBLIC_GISCUS_CATEGORY=Announcements
NEXT_PUBLIC_GISCUS_CATEGORY_ID=your-category-id
```

*Graceful degradation:* If any giscus variable is missing, the comments section is cleanly hidden.

---

## 4. Own-MP3 Music Player

To enable the "Now playing" music section:
1. Place audio files in `public/audio/<filename>.mp3` (ensure you own the copyright or use public-domain recordings).
2. Register the track metadata in `content/tracks.ts`.
3. If no tracks exist or a file is missing, the player section stays hidden.

---

## 5. Domain & Vercel Deployment

1. Point your domain `dipeshdev.site` to Vercel:
   - A Record: `76.76.21.21`
   - CNAME (www): `cname.vercel-dns.com`
2. Add all environment variables in your Vercel project settings under Settings > Environment Variables.
