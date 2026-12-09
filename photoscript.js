const lightbox = document.querySelector(".photo-lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeButton = document.querySelector(".lightbox-close");

document.querySelectorAll(".gallery-photo").forEach((photoButton) => {
  photoButton.addEventListener("click", () => {
    const photo = photoButton.querySelector("img");
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightbox.showModal();
  });
});

closeButton.addEventListener("click", () => {
  lightbox.close();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

const galleryViewport = document.querySelector(".gallery-viewport");
const galleryPages = [...document.querySelectorAll(".gallery-page")];
const previousButton = document.querySelector(".gallery-previous");
const nextButton = document.querySelector(".gallery-next");
const pageStatus = document.querySelector(".gallery-page-status");

if (galleryViewport && galleryPages.length && previousButton && nextButton && pageStatus) {
  const updateGalleryControls = () => {
    const currentPage = Math.min(
      galleryPages.length - 1,
      Math.round(galleryViewport.scrollLeft / galleryViewport.clientWidth),
    );

    pageStatus.textContent = `${currentPage + 1} / ${galleryPages.length}`;
    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === galleryPages.length - 1;
  };

  const showGalleryPage = (pageIndex) => {
    galleryViewport.scrollTo({
      left: pageIndex * galleryViewport.clientWidth,
      behavior: "smooth",
    });
  };

  previousButton.addEventListener("click", () => {
    const currentPage = Math.round(galleryViewport.scrollLeft / galleryViewport.clientWidth);
    showGalleryPage(Math.max(0, currentPage - 1));
  });

  nextButton.addEventListener("click", () => {
    const currentPage = Math.round(galleryViewport.scrollLeft / galleryViewport.clientWidth);
    showGalleryPage(Math.min(galleryPages.length - 1, currentPage + 1));
  });

  galleryViewport.addEventListener("scroll", updateGalleryControls, { passive: true });
  window.addEventListener("resize", updateGalleryControls);
  updateGalleryControls();
}
