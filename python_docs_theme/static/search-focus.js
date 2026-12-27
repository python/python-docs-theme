function isInputFocused() {
  const activeElement = document.activeElement;
  return (
    activeElement.tagName === 'INPUT' ||
    activeElement.tagName === 'TEXTAREA' ||
    activeElement.isContentEditable
  );
}

document.addEventListener('keydown', function(event) {
  if (event.key !== '/' || isInputFocused()) {
    return;
  }

  // The mobile and desktop search forms are visible at different widths.
  const searchBoxes = document.querySelectorAll(
    '.nav-content .search input[type="search"], .inline-search input[type="search"]'
  );
  for (const searchBox of searchBoxes) {
    if (searchBox.getClientRects().length) {
      // Prevent "/" from being entered in the search box.
      event.preventDefault();
      searchBox.focus();
      break;
    }
  }
});
