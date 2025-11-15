// const API_BASE = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') ? 'http://127.0.0.1:8000/api' : '/api';

// async function submitFeedback(){
//   const name = (document.getElementById('name') && document.getElementById('name').value) || 'Anonymous';
//   const mentor = (document.getElementById('mentor') && document.getElementById('mentor').value) || '';
//   const week = (document.getElementById('week') && document.getElementById('week').value) || '';
//   const comment = (document.getElementById('comment') && document.getElementById('comment').value) || '';

//   // Use window.selectedRating instead of selectedRating
//   if(!window.selectedRating || window.selectedRating < 1){ alert('Please select a rating'); return; }
//   if(comment.length < 3){ alert('Please add a short comment'); return; }

//   const payload = { name, mentor, week, rating: window.selectedRating, comment };

//   try {
//     const res = await fetch(API_BASE + '/submit/', {
//       method: 'POST',
//       headers: {'Content-Type':'application/json'},
//       body: JSON.stringify(payload)
//     });
//     if(res.ok){
//       const msgEl = document.getElementById('msg');
//       if(msgEl) msgEl.innerText = 'Saved ✓ Redirecting to feedback...';
//       setTimeout(()=> window.location.href = 'feedback.html', 600);
//     } else {
//       const err = await res.json();
//       alert('Error: ' + (err.error || 'Server error'));
//     }
//   } catch(e){
//     alert('Network error. Is the Django server running?');
//     console.error(e);
//   }
// }

// function clearForm(){ 
//   document.getElementById('name').value=''; 
//   document.getElementById('mentor').value=''; 
//   document.getElementById('week').value=''; 
//   document.getElementById('comment').value=''; 
//   window.selectedRating=0; 
//   resetStars(); 
//   // Reset preview
//   document.getElementById('pv-name').innerText = 'Anonymous';
//   document.getElementById('pv-comment').innerText = 'Your comment preview...';
//   document.getElementById('pv-stars').innerText = '☆☆☆☆☆';
// }

// async function loadFeedback(){
//   const list = document.getElementById('feedbackList');
//   if(!list) return;
//   list.innerHTML = '';
//   try {
//     const res = await fetch(API_BASE + '/list/');
//     const data = await res.json();
//     if(!Array.isArray(data) || data.length === 0){ list.innerHTML = '<div style="color:#64748b">No feedback yet.</div>'; document.getElementById('avgRating') && (document.getElementById('avgRating').innerText='0.0'); return; }
//     // compute avg
//     const avg = data.reduce((s,x)=> s + (x.rating||0), 0) / data.length;
//     document.getElementById('avgRating') && (document.getElementById('avgRating').innerText = avg.toFixed(1));
//     data.forEach(item=>{
//       const stars = '★'.repeat(item.rating) + '☆'.repeat(5-item.rating);
//       const card = document.createElement('div'); card.className='feedback-card';
//       card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;"><div style="font-weight:800;">${escapeHtml(item.name)} ${item.mentor?('<span style="color:#94a3b8;font-weight:600;margin-left:8px;">• '+escapeHtml(item.mentor)+'</span>'):''}</div><div style="color:var(--gold); font-weight:800;">${stars}</div></div><div style="color:#64748b;margin-top:8px;">${escapeHtml(item.comment)}</div><div style="color:#94a3b8;font-size:12px;margin-top:8px;">${item.created_at}</div>`;
//       list.appendChild(card);
//     });
//   } catch(e){
//     console.error(e);
//     list.innerHTML = '<div style="color:#64748b">Could not load (server?)</div>';
//   }
// }

// function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g, m=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[m])); }
// document.addEventListener('DOMContentLoaded', ()=> loadFeedback());

// API Base URL
// API Base URL
const API_BASE = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')
  ? 'http://127.0.0.1:8000/api'
  : '/api';

/* ---------------------------------------------------------
   SUBMIT FEEDBACK
--------------------------------------------------------- */
async function submitFeedback(){
  const name = document.getElementById('name')?.value || 'Anonymous';
  const mentor = document.getElementById('mentor')?.value || '';
  const week = document.getElementById('week')?.value || '';
  const comment = document.getElementById('comment')?.value || '';

  if(!window.selectedRating || window.selectedRating < 1){
    alert('Please select a rating');
    return;
  }
  if(comment.length < 3){
    alert('Please add a short comment');
    return;
  }

  const payload = { name, mentor, week, rating: window.selectedRating, comment };

  try {
    const res = await fetch(API_BASE + '/submit/', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });

    if(res.ok){
      const msgEl = document.getElementById('msg');
      if(msgEl) msgEl.innerText = 'Saved ✓ Redirecting to feedback...';
      setTimeout(() => window.location.href = '/feedback/', 500);
    }
  } catch(e){
    alert("Network error. Is Django running?");
  }
}

/* ---------------------------------------------------------
   CLEAR FORM
--------------------------------------------------------- */
function clearForm(){ 
  if(document.getElementById('name')) document.getElementById('name').value='';
  if(document.getElementById('mentor')) document.getElementById('mentor').value='';
  if(document.getElementById('week')) document.getElementById('week').value='';
  if(document.getElementById('comment')) document.getElementById('comment').value='';

  window.selectedRating = 0;
  resetStars();

  // Live preview reset
  if(document.getElementById('pv-name')) document.getElementById('pv-name').innerText = 'Anonymous';
  if(document.getElementById('pv-comment')) document.getElementById('pv-comment').innerText = 'Your comment preview...';
  if(document.getElementById('pv-stars')) document.getElementById('pv-stars').innerText = '☆☆☆☆☆';
}

/* ---------------------------------------------------------
   LOAD FEEDBACK LIST (with optional filtering)
--------------------------------------------------------- */
async function loadFeedback(filters = {}){
  const list = document.getElementById('feedbackList');
  if(!list) return;

  list.innerHTML = '';

  try {
    const res = await fetch(API_BASE + '/list/');
    let data = await res.json();

    // Apply filters (mentor, week)
    if(filters.mentor){
      data = data.filter(f => f.mentor?.toLowerCase().includes(filters.mentor.toLowerCase()));
    }
    if(filters.week){
      data = data.filter(f => f.week == filters.week);
    }

    // No entries?
    if(!Array.isArray(data) || data.length === 0){
      list.innerHTML = '<div style="color:#64748b">No feedback found.</div>';
      const avgEl = document.getElementById('avgRating');
      if(avgEl) avgEl.innerText = '0.0';
      return;
    }

    // Average rating calculation
    const avg = data.reduce((s, item) => s + (item.rating||0), 0) / data.length;
    const avgEl = document.getElementById('avgRating');
    if(avgEl) avgEl.innerText = avg.toFixed(1);

    // Render cards
    data.forEach(item => {
      const stars = '★'.repeat(item.rating) + '☆'.repeat(5-item.rating);

      const card = document.createElement('div');
      card.className = 'feedback-card';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-weight:800;">
            ${escapeHtml(item.name)}
            ${item.mentor ? `<span style="color:#94a3b8;"> • ${escapeHtml(item.mentor)}</span>` : ""}
          </div>
          <div style="color:var(--gold); font-weight:800;">${stars}</div>
        </div>
        <div style="color:#64748b; margin-top:8px;">${escapeHtml(item.comment)}</div>
        <div style="color:#94a3b8; font-size:12px; margin-top:8px;">${item.created_at}</div>
      `;
      list.appendChild(card);
    });

  } catch(e){
    console.error(e);
    list.innerHTML = '<div style="color:#64748b">Could not load feedback.</div>';
  }
}

/* ---------------------------------------------------------
   CLEAR ALL FEEDBACK (UI only)
--------------------------------------------------------- */
function clearAllFeedbackUI(){
  const list = document.getElementById("feedbackList");
  if(list){
    list.innerHTML = '<div style="color:#64748b">Cleared list (UI only)</div>';
  }
}

/* ---------------------------------------------------------
   RESET DATABASE (DELETE everything)
--------------------------------------------------------- */
async function resetDB(){
  if(!confirm("Delete ALL feedback permanently?")) return;

  try {
    const res = await fetch(API_BASE + "/reset/", { method: "POST" });

    if(res.ok){
      alert("Database cleared successfully.");
      loadFeedback();
    }
    else alert("Reset failed.");
  } 
  catch(err){
    alert("Network error.");
    console.error(err);
  }
}

/* ---------------------------------------------------------
   APPLY FILTER BUTTON
--------------------------------------------------------- */
function applyFilters(){
  const mentorVal = document.getElementById("filterMentor")?.value || "";
  const weekVal = document.getElementById("filterWeek")?.value || "";

  const filters = {
    mentor: mentorVal,
    week: weekVal
  };

  loadFeedback(filters);
}

/* ---------------------------------------------------------
   EXPORT CSV
--------------------------------------------------------- */
function exportCSV(){
  window.location.href = API_BASE + "/export/";
}

/* ---------------------------------------------------------
   HTML ESCAPE
--------------------------------------------------------- */
function escapeHtml(s){
  return String(s||'').replace(/[&<>"']/g, m => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":"&#39;"
  }[m]));
}

/* ---------------------------------------------------------
   AUTO LOAD
--------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  loadFeedback();
});
