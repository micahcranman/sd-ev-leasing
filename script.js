// Gallery thumbnail swap
function swap(thumb){
  const gallery = thumb.closest('.vehicle-gallery');
  const main = gallery.querySelector('.v-main');
  main.src = thumb.src;
  gallery.querySelectorAll('.v-thumbs img').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}
// Mark first thumb active in each gallery
document.querySelectorAll('.vehicle-gallery').forEach(g => {
  const first = g.querySelector('.v-thumbs img');
  if (first) first.classList.add('active');
});

// Lead form -> AJAX submit to Formspree (keeps user on page)
const form = document.getElementById('leadForm');
const note = document.getElementById('formNote');
if (form) {
  form.addEventListener('submit', async (e) => {
    const action = form.getAttribute('action');
    // If endpoint not yet configured, let it fall through to mailto fallback
    if (!action || action.indexOf('FORMSPREE') !== -1) {
      e.preventDefault();
      note.className = 'form-note err';
      note.textContent = 'Form is being set up — please call or text (650) 332-1419 for now.';
      return;
    }
    e.preventDefault();
    note.className = 'form-note';
    note.textContent = 'Sending…';
    try {
      const data = new FormData(form);
      const res = await fetch(action, { method:'POST', body:data, headers:{'Accept':'application/json'} });
      if (res.ok) {
        form.reset();
        note.className = 'form-note ok';
        note.textContent = "Thanks! Your inquiry is in — I'll get back to you shortly.";
      } else {
        throw new Error('bad response');
      }
    } catch (err) {
      note.className = 'form-note err';
      note.textContent = 'Something went wrong. Please call or text (650) 332-1419.';
    }
  });
}
