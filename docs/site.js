// The only setting of this website.
/** Where people ask for a place in the beta, e.g. 'https://wa.me/972…'. Empty: the button is not shown. */
const CONTACT = '';

const show = (id) => { document.getElementById(id).hidden = false; };
if (CONTACT) for (const a of document.querySelectorAll('[data-contact]')) { a.href = CONTACT; a.hidden = false; }

// the newest published version, beta or not, with a Windows installer (the list is kept by .github/workflows/versions.yml)
fetch('releases.json', { cache: 'no-cache' })
  .then((r) => (r.ok ? r.json() : []))
  .then((list) => {
    const found = list.map((r) => ({ r, file: r.assets.find((a) => /^PHASE-Setup-.*\.exe$/.test(a.name)) })).find((x) => x.file && !x.r.draft);
    if (!found) return show('soon');
    const a = document.getElementById('download-link');
    a.href = found.file.browser_download_url;
    document.getElementById('version').textContent = `${found.r.tag_name.replace(/^v/, '')} · ${Math.round(found.file.size / 1e6)} MB`;
    document.getElementById('notes').href = found.r.html_url;
    show('ready');
    // the Mac test version, when that same release has it
    const mac = ['arm64', 'x64'].map((arch) => [arch, found.r.assets.find((f) => f.name.startsWith('PHASE-') && f.name.endsWith(`-${arch}.dmg`))]);
    if (mac.every(([, f]) => !f)) return;
    for (const [arch, f] of mac) {
      const link = document.getElementById(`mac-${arch}`);
      if (f) link.href = f.browser_download_url;
      else link.hidden = true;
    }
    show('mac');
  })
  .catch(() => show('soon'));
