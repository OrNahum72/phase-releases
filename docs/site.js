// The only settings of this website.
const REPO = 'OrNahum72/phase-releases';
/** Where people ask for a place in the beta, e.g. 'https://wa.me/972…'. Empty: the button is not shown. */
const CONTACT = '';

const show = (id) => { document.getElementById(id).hidden = false; };
if (CONTACT) for (const a of document.querySelectorAll('[data-contact]')) { a.href = CONTACT; a.hidden = false; }

// the newest published version, beta or not, with a Windows installer
fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10`)
  .then((r) => (r.ok ? r.json() : []))
  .then((list) => {
    const found = list.map((r) => ({ r, file: r.assets.find((a) => /^PHASE-Setup-.*\.exe$/.test(a.name)) })).find((x) => x.file && !x.r.draft);
    if (!found) return show('soon');
    const a = document.getElementById('download-link');
    a.href = found.file.browser_download_url;
    document.getElementById('version').textContent = `${found.r.tag_name.replace(/^v/, '')} · ${Math.round(found.file.size / 1e6)} MB`;
    document.getElementById('notes').href = found.r.html_url;
    show('ready');
  })
  .catch(() => show('soon'));
