// Thumbnail fallback: try maxresdefault first, fallback to hqdefault if it fails
document.querySelectorAll('.video-thumbnail img').forEach(img => {
    img.addEventListener('error', function () {
        // If maxresdefault fails, try hqdefault
        if (this.src.includes('maxresdefault')) {
            this.src = this.src.replace('maxresdefault', 'hqdefault');
        }
    });
});

// Tab switching functionality
const tabs = document.querySelectorAll('.music-tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        if (tab.classList.contains('active')) return;
        stopVideo();
        tabs.forEach(t => {
            t.classList.toggle('active', t === tab);
            t.setAttribute('aria-pressed', String(t === tab));
        });
        tabContents.forEach(content => content.classList.remove('active'));

        // Show corresponding content
        const tabId = tab.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Modal functionality
const modal = document.getElementById('mediaModal');
const modalBody = modal.querySelector('.modal-body');
const modalClose = modal.querySelector('.modal-close');
const modalOverlay = modal.querySelector('.modal-overlay');

// Restore the thumbnail when switching videos or tabs.
function stopVideo() {
    const playing = document.querySelector('.video-thumbnail.playing');
    if (!playing) return;
    playing.querySelector('iframe').remove();
    playing.classList.remove('playing');
}

document.querySelectorAll('.video-thumbnail').forEach(element => {
    element.addEventListener('click', () => {
        if (element.classList.contains('playing')) return;
        stopVideo();
        const player = document.createElement('iframe');
        player.src = `https://www.youtube.com/embed/${element.dataset.videoId}?autoplay=1&playsinline=1`;
        player.title = element.querySelector('img').alt;
        player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        player.allowFullscreen = true;
        element.classList.add('playing');
        element.append(player);
    });
});

let openScore;
// Open modal for images (scores)
document.querySelectorAll('[data-modal-type="image"]').forEach(element => {
    element.addEventListener('click', function () {
        const img = this.querySelector('img');
        // Open the full-size score when there is one; the card itself shows a small thumbnail
        const imgSrc = img.dataset.full || img.getAttribute('src');
        const imgAlt = img.getAttribute('alt');

        modalBody.innerHTML = `
      <div class="modal-image-wrapper">
        <img src="${imgSrc}" alt="${imgAlt}" />
      </div>
    `;
        openScore = element;
        modal.classList.add('active');
        modalClose.focus();
        document.body.style.overflow = 'hidden';
    });
});

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    modalBody.replaceChildren();
    openScore.focus({ preventScroll: true });
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});
