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
