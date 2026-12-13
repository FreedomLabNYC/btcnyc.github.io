(() => {
  const list = document.querySelector('#questions .rows');
  const rows = [...list.querySelectorAll('details')];
  const room = document.querySelector('#questions .room');
  const photo = document.querySelector('#photo');

  // Match the closed accordion, even when an answer is open.
  function borders(node) {
    const style = getComputedStyle(node);
    return parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
  }
  function sizePhoto() {
    const height = rows.reduce((sum, row) => sum + borders(row) +
      row.querySelector('summary').getBoundingClientRect().height, borders(list));
    room.style.setProperty('--closed-height', `${height}px`);
  }
  const observer = new ResizeObserver(sizePhoto);
  rows.forEach(row => {
    observer.observe(row.querySelector('summary'));
    row.addEventListener('toggle', () => {
      if (!row.open) return;
      rows.forEach(other => { if (other !== row) other.open = false; });
      if (row.getBoundingClientRect().top < 80) row.scrollIntoView({block: 'start'});
    });
  });
  sizePhoto();
  room.addEventListener('click', () => {
    photo.querySelector('img').src = room.querySelector('img').src;
    photo.showModal();
  });
  photo.addEventListener('click', event => {
    if (event.target === photo) photo.close();
  });
})();
