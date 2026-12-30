// Optional manually listed artworks.
const artworks = [];

// Images uploaded to the repository root appear automatically.
fetch('https://api.github.com/repos/mustafa007M/riwaq-gallery-site/contents/')
  .then(response => {
    if (!response.ok) throw new Error('Gallery unavailable');
    return response.json();
  })
  .then(files => {
    if (!Array.isArray(files)) return;
    const images = files.filter(file => file.type === 'file' && /\.(jpe?g|png|webp|gif|avif)$/i.test(file.name));
    images.sort((a, b) => a.name.localeCompare(b.name));
    for (const file of images) {
      const name = file.name.replace(/\.[^.]+$/, '');
      const category = /^design-/i.test(name) ? 'تصميم' : /^abstract-/i.test(name) ? 'تجريد' : 'رسومات';
      artworks.push({ title: name.replace(/^(design|abstract)-/i, '').replace(/[-_]/g, ' '), category, src: file.download_url });
    }
    if (typeof render === 'function') render();
  })
  .catch(() => { /* Keep manually listed artworks available. */ });
