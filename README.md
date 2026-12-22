# Cueframe

Cueframe is a browser-based stage-manager cue editor with a video preview, musical timeline, cast movement, TTML karaoke lyrics, project files, Google sign-in, Google Drive project storage, and fast MP4 export.

## Run locally

Requirements: Node.js 18 or newer.

```powershell
npm start
```

Open `http://localhost:8080`.

## Validate

```powershell
npm run check
```

## GitHub upload

Create an empty repository on GitHub, then run these commands from this folder:

```powershell
git init
git add .
git commit -m "Initial Cueframe project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your GitHub values.

## Keep local changes synced

After editing files:

```powershell
git add .
git commit -m "Describe your change"
git push
```

To pull changes made from another computer:

```powershell
git pull
```

If the repository already exists and you have an existing local checkout, set its remote with:

```powershell
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

## GitHub Pages

In the GitHub repository:

1. Open **Settings > Pages**.
2. Set **Source** to **Deploy from a branch**.
3. Choose `main` and `/ (root)`.
4. Save.

The site will be available at:

`https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/`

## Google sign-in

The app contains the OAuth web client ID for Google sign-in. In Google Cloud Console, add these authorized JavaScript origins:

- `http://localhost:8080`
- `https://YOUR_USERNAME.github.io`

The OAuth redirect behavior is handled by Google Identity Services in the browser. The client ID is not a secret.

## Project files

Use **File > Save as file** to download a `.cueframe.json` project file and **File > Import project** to load one. Signed-in Gmail accounts can also save and open projects from Google Drive.

## Supabase database

The app automatically syncs the current project to Supabase when it runs on Vercel. Browser localStorage remains the fallback if the database is unavailable.

In the Supabase SQL editor, create this table and public policies:

```sql
create table public.cueframe_projects (
  id text primary key,
  name text not null,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.cueframe_projects enable row level security;

create policy "Cueframe projects are readable"
on public.cueframe_projects for select
using (true);

create policy "Cueframe projects can be inserted"
on public.cueframe_projects for insert
with check (true);

create policy "Cueframe projects can be updated"
on public.cueframe_projects for update
using (true)
with check (true);
```

The required columns are:

- `id` (`text`, primary key): Cueframe's project UUID.
- `name` (`text`): The project name, used for quick display and sorting.
- `data` (`jsonb`): The complete Cueframe project object.
- `updated_at` (`timestamptz`): Last save time; defaults to the current time.

In Vercel, add these project environment variables:

- `SUPABASE_URL`: Your Supabase project URL, for example `https://your-project.supabase.co`.
- `SUPABASE_ANON_KEY`: The project's anon/public key.

Redeploy after adding the variables. The serverless endpoint is `/api/projects`.

The sample policies allow any visitor to read and write projects. For a private production app, replace them with authenticated policies and connect Supabase Auth to the app.
