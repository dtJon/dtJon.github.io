# dtjon.github.io

Jon Lind's personal site: a static page built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run it

```sh
npm install
npm run dev      # local preview with live reload
npm run build    # writes the site to dist/
```

A push to the default branch builds and deploys the site through `.github/workflows/deploy.yml`. In the repo's **Settings → Pages**, the source must be **GitHub Actions**.

## Change the content

Lists live in `src/data/` as JSON. Edit a file, commit, and the page rebuilds.

### Add an article: `src/data/articles.json`

```json
{
  "title": "Post title",
  "url": "https://www.servicenow.com/community/...",
  "date": "2026-11-12",
  "topic": "ATF and Testing",
  "tags": ["atf"],
  "views": 620,
  "featured": true,
  "repo": "https://github.com/jon-lind-sn/atf-adder",
  "summary": "One or two sentences."
}
```

- `date` is `YYYY-MM-DD` or `YYYY-MM`. Use `""` for an undated video. The list sorts itself, newest first.
- `topic` becomes a filter button. Reuse an existing topic, or type a new one to add a button.
- `views`, `featured` and `repo` are optional. Featured posts also appear in the cards above the list, which fit three across.

### Add a talk: `src/data/talks.json`

```json
{ "when": "Nov 2025", "title": "Talk title", "detail": "Platform Academy session", "url": "https://..." }
```

Talks appear in file order. Use `"url": ""` if there is nothing to link to.

### Add a repo: `src/data/repos.json`

```json
{ "repo": "atf-adder", "description": "What it does, in one sentence." }
```

`repo` is the repository name under `github.com/jon-lind-sn`.

### Other lists

| File | What it holds |
| --- | --- |
| `apps.json` | Large cards with a screenshot. Put the image in `public/img/` and set `image` to `/img/name.jpg`. |
| `personal.json` | Personal projects, under `github.com/dtJon`. Hidden for now, see below. |
| `site.json` | Switches for optional parts of the page |
| `jobs.json` | Career timeline. `start` and `end` are decimal years, `"end": null` means current, and `kind` is `product`, `consulting` or `engineering`. |
| `stats.json` | The two large numbers |
| `stops.json` | Stops on the SDLC loop, with their positions in the drawing |

### Optional: more personal projects panel

The row of small project cards under Lightning Proximity Alert is hidden. To bring it back:

1. In `src/data/site.json`, set `"showMoreProjects": true`.
2. Edit the cards in `src/data/personal.json`. Each one has a `repo` (the name under `github.com/dtJon`), a `title` and a `description`. The cards fit three across.

The panel's markup is at the end of `src/components/Built.astro`, and its styles are the `.also` rules in `src/styles/global.css`.

The rest of the wording is in `src/components/`, one file per section. Colors and styles are in `src/styles/global.css`.
