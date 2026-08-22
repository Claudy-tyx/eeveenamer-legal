# EeveeNamer website

Static HTML/CSS/JavaScript site intended for GitHub Pages.

## Preview locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Links you should replace before publishing

### Discord bot invite URL
Open `index.html` and search for:

```html
href="#"
```

The placeholder is inside the final **Invite EeveeNamer** button. Replace `#` with your Discord OAuth2 bot invite URL.

The hero **Invite EeveeNamer** button currently uses `href="#invite"` intentionally. It scrolls down to the final invite section, so you can keep that or replace it with the direct invite URL too.

### Support server / contact link (optional)
The legal pages currently display the Discord username `@shiori_sakura` as plain text. If you later create a public support-server invite, you can turn that into a link in `privacy.html` and `terms.html`, or add a Support link to each footer.

### Site navigation
Internal links are already connected:
- `index.html`
- `commands.html`
- `tiers.html`
- `privacy.html`
- `terms.html`

You do not need to edit these for normal GitHub Pages hosting.

## Command list
The searchable command data lives in:

`js/commands.js`

Edit the `COMMANDS` array whenever EeveeNamer gains, removes, or renames commands. The page search/filter UI updates automatically.

## Live status
The status panel on `index.html` is currently static. Search for `EeveeNamer Status` in `index.html` when you are ready to connect it to a live API/status endpoint.

## Tier details
Tier cards and the comparison table live in `tiers.html`. Update both if tier limits or perks change.
