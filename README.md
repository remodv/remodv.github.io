# Wajibat Bacher (واجبات باچر)

A static website for a class group. It shows the weekly timetable, the daily homework post, appointments, and downloadable lesson files.

**Live site:** https://remodv.github.io
**Version:** 27.01
**Director:** Reda Mohammed (رضا محمد), project owner and supervisor.
**Programmer:** Claude.

## Structure

- `public/`: the website, served by GitHub Pages.
- `.github/workflows/`: `pages.yml` deploys the site, `quality.yml` checks JavaScript syntax.

## Data

The website reads and writes data through Supabase. The database is managed in the Supabase dashboard and is not stored in this repository. The anon key in `public/assets/js/config.js` is public by design. Service keys and database passwords are never stored here.

## Security

To report a security problem, do not open a public issue. Contact the owner privately through the GitHub profile at github.com/remodv, and include the file, the steps to reproduce, and the expected impact.

Protections in place:

- Admin writes are allowed only for the single admin account, checked in the database functions and policies, not only in the frontend.
- Row Level Security is enabled on every table.
- Secrets are never stored in this repository.

Known open items:

- The PDF viewer uses PDF.js 4.10.38, loaded from jsDelivr on first preview.
- The admin user ID appears in two places (SQL and the frontend), and both must match.

Only the latest release receives security fixes.

## Contributing

Open an issue before any change larger than a small fix. Do not change the website's design without the owner's approval, and never commit secrets. Test changes on desktop and on a phone-sized screen.

Versions use the form `YY.MM.DD.N`. Each release updates the footer, the `?v=` queries, the service worker cache name, this file, `pyproject.toml`, and the release notes below.

## Release notes

### 27.01 (stable)
- Repository cleaned up: removed the Telegram bot, the SQL migration files, the end-to-end tests, and the unused workflows. The live database is unchanged.
- Timetable print fits on one A4 page.
- First visit no longer reloads the page after the service worker takes control.
- Timetable saving inserts a missing day row.
- Admin delete functions return `not_found` when the record does not exist.

Older releases are listed as Git tags on GitHub.

## Licence

MIT. See `LICENSE`. Lesson files uploaded to the files page are not covered by the licence.
