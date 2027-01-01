# Wajibat Bacher (واجبات باچر)

A static website for a class group, with a glass design in light and dark modes that fits phones, tablets and wide screens.

**Live site:** https://remodv.github.io
**Version:** v27.2
**Director:** Reda Mohammed (رضا محمد), project owner and supervisor.
**Programmer:** Claude.

## Pages

- **Home:** next post date, create button, nearest appointments.
- **Post:** five named steps, then copy or share. Homework and exam drafts are kept for two days.
- **Appointments:** upcoming and past, one per row.
- **Timetable:** pick subjects from a window, print on a single A4 page.
- **Files:** folders, search by name, PDF preview, download.
- **Admin:** timetable, data, appointments and files, for the admin account only.

## Interface

- Wide screens have a full-height side bar; narrower screens have a bottom bar.
- Windows are centred over a blurred page and close with the close button, the X or a tap outside.
- Installable (PWA) and shows the last saved data offline. Files need a connection.

## Structure

- `public/`: the website, served by GitHub Pages.
- `public/assets/css/`: `styles.css` base, `glass.css` theme, `responsive.css` screen sizes.
- `public/assets/js/`: page logic, `modal.js` windows, `find.js` search, `ux.js` drafts and confirmations.
- `public/admin/` and `public/files/`: the admin and files pages.
- `.github/workflows/`: `pages.yml` deploys, `quality.yml` checks JavaScript syntax.

## Run locally

```bash
python -m http.server 8080 -d public
```

## Data

Data lives in Supabase and is managed in its dashboard. The anon key in `public/assets/js/config.js` is public by design. Service keys and passwords are never stored in the repository.

## Security

- Only the single admin account can write; database functions and policies enforce it.
- Row Level Security is enabled on all tables.
- PDF.js 4.10.38 is loaded from jsDelivr on first preview.

Report security problems privately to the owner via github.com/remodv.

## Contributing

Open an issue before anything larger than a small fix, and do not change the design without the owner's approval. The version appears in the page footer, the `?v=` queries, the cache name in `sw.js`, both READMEs and `pyproject.toml`.

## License

MIT, see `LICENSE`. Uploaded lesson files are not covered.
