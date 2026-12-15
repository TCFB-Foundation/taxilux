"use strict";

function mountFleetImage(image, primary, alternate, credit) {
  let current = primary;

  function show(source) {
    if (credit) credit.href = source.page;
    if (image.getAttribute("src") !== source.image) image.src = source.image;
  }

  function onError() {
    if (current === primary && alternate && alternate.image !== primary.image) {
      current = alternate;
      show(current);
      return;
    }

    image.hidden = true;
    if (credit) credit.hidden = true;
    image.removeEventListener("error", onError);
  }

  const alreadyFailed = image.getAttribute("src") === primary.image && image.complete && !image.naturalWidth;
  image.addEventListener("error", onError);
  show(primary);
  // The hero can finish or fail before the deferred scripts run.
  if (alreadyFailed) onError();
}
