// Großer Startknopf über dem Standbild. Ohne JavaScript bleiben die normalen Videotasten.
{
  const film = document.getElementById('film');
  const start = document.getElementById('start');
  film.controls = false;
  start.hidden = false;
  start.addEventListener('click', () => { film.play().catch(() => {}); film.focus(); });
  film.addEventListener('play', () => { start.hidden = true; film.controls = true; });
}
