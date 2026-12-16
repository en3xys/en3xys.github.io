document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('siteHeader');
    if (header) {
        const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 36);
        syncHeader();
        window.addEventListener('scroll', syncHeader, { passive: true });
    }

    const modal = document.getElementById('lightboxModal');
    const modalImg = document.getElementById('lightboxImg');
    const captionText = document.getElementById('lightboxCaption');
    const closeBtn = document.querySelector('.lightbox-close');

    if (modal && modalImg) {
        const openLightbox = (src, caption) => {
            modal.style.display = 'flex';
            modalImg.src = src;
            if (captionText) captionText.textContent = caption || '';
        };
        const closeLightbox = () => { modal.style.display = 'none'; };

        document.querySelectorAll('.img-lightbox-trigger, .featured-image-wrapper, .masonry-card, .sc-item, .screen-thumb-card, .life-card, .phone-shot').forEach(el => {
            el.addEventListener('click', () => {
                const img = el.querySelector('img');
                const full = el.getAttribute('data-full') || (img ? img.src : '');
                if (!full) return;
                let caption = el.getAttribute('data-caption') || '';
                if (!caption && el.classList.contains('masonry-card')) {
                    const t = el.querySelector('.masonry-title')?.textContent || '';
                    const d = el.querySelector('.masonry-dim')?.textContent || '';
                    caption = d ? `${t} (${d})` : t;
                }
                if (!caption) {
                    caption = el.querySelector('.image-caption')?.textContent?.trim() || (img ? img.alt : '');
                }
                openLightbox(full, caption);
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeLightbox(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
    }
});
