document.addEventListener('DOMContentLoaded', () => {
  // Back to top button
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Inline Video Players with Play Button Overlay
  const cards = Array.from(document.querySelectorAll('.video-frame-card'));

  cards.forEach((card) => {
    const video = card.querySelector('.showcase-video');
    const playBtn = card.querySelector('.video-play-btn');
    if (!video || !playBtn) return;

    const pauseOthers = () => {
      cards.forEach((otherCard) => {
        if (otherCard !== card) {
          const otherVideo = otherCard.querySelector('.showcase-video');
          if (otherVideo && !otherVideo.paused) {
            otherVideo.pause();
          }
        }
      });
    };

    const startPlayback = () => {
      pauseOthers();
      if (!card.dataset.started) {
        video.currentTime = 0;
        card.dataset.started = '1';
      }
      video.controls = true;
      video.play();
    };

    playBtn.addEventListener('click', startPlayback);

    video.addEventListener('play', () => {
      card.classList.add('is-playing');
      video.controls = true;
    });

    video.addEventListener('pause', () => {
      card.classList.remove('is-playing');
      if (video.ended || video.currentTime < 0.6) {
        video.controls = false;
      }
    });

    video.addEventListener('ended', () => {
      card.classList.remove('is-playing');
      video.controls = false;
    });
  });
});
