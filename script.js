// Gallery thumbnail swap
function swap(thumb){
  const gallery = thumb.closest('.vehicle-gallery');
  const main = gallery.querySelector('.v-main');
  main.src = thumb.src;
  gallery.querySelectorAll('.v-thumbs img').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}
document.querySelectorAll('.vehicle-gallery').forEach(g => {
  const first = g.querySelector('.v-thumbs img');
  if (first) first.classList.add('active');
});

// Map a vehicle key -> the checkbox value in the apply form
const VEHICLE_LABELS = {
  'mache':   '2023 Ford Mustang Mach-E',
  'i4':      '2024 BMW i4',
  'tesla-a': '2023 Tesla Model 3 (Unit A)',
  'tesla-b': '2023 Tesla Model 3 (Unit B)'
};

// "Apply Now" on a vehicle card preselects that vehicle in the application
document.querySelectorAll('.apply-link').forEach(link => {
  link.addEventListener('click', () => {
    const key = link.getAttribute('data-vehicle');
    const label = VEHICLE_LABELS[key];
    if (!label) return;
    document.querySelectorAll('.vehicles-field input[type=checkbox]').forEach(cb => {
      cb.checked = (cb.value === label);
    });
  });
});

// Generic Formspree AJAX handler
function wireForm(formId, noteId, opts){
  const form = document.getElementById(formId);
  const note = document.getElementById(noteId);
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const action = form.getAttribute('action');
    if (!action || action.indexOf('FORMSPREE') !== -1) {
      note.className = 'form-note err';
      note.textContent = 'Form is being set up — please text (404) 429-3526 for now.';
      return;
    }
    note.className = 'form-note';
    note.textContent = 'Sending…';
    try {
      const data = new FormData(form);
      const res = await fetch(action, { method:'POST', body:data, headers:{'Accept':'application/json'} });
      if (!res.ok) throw new Error('bad response');
      if (opts && opts.onSuccess) { opts.onSuccess(); return; }
      form.reset();
      note.className = 'form-note ok';
      note.textContent = opts && opts.successMsg ? opts.successMsg : 'Thanks! Your message is in.';
    } catch (err) {
      note.className = 'form-note err';
      note.textContent = 'Something went wrong. Please text (404) 429-3526.';
    }
  });
}

// Application form -> swap to thank-you screen on success
wireForm('applyForm', 'applyNote', {
  onSuccess: () => {
    const form = document.getElementById('applyForm');
    const ty = document.getElementById('applyThankYou');
    form.hidden = true;
    ty.hidden = false;
    ty.scrollIntoView({ behavior:'smooth', block:'center' });
  }
});

// Contact form -> inline confirmation
wireForm('leadForm', 'leadNote', {
  successMsg: "Thanks! Your message is in — I'll get back to you shortly."
});
