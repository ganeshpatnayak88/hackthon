document.addEventListener('DOMContentLoaded', async ()=>{
  const API_BASE = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') ? 'http://127.0.0.1:8000/api' : '/api';
  try {
    const res = await fetch(API_BASE + '/list/');
    const data = await res.json();
    const ratings = data.map(d=>d.rating || 0);
    const labels = data.map((_,i)=> '#' + (i+1));
    const dist = [0,0,0,0,0];
    ratings.forEach(r=>{ if(r>=1 && r<=5) dist[r-1]++; });
    // bar
    const bar = document.getElementById('ratingBarChart');
    if(bar){
      new Chart(bar, { type:'bar', data:{ labels:['1★','2★','3★','4★','5★'], datasets:[{ data:dist, backgroundColor:['rgba(255,110,199,0.9)','rgba(255,200,90,0.9)','rgba(170,170,255,0.9)','rgba(124,77,255,0.95)','rgba(0,210,255,0.95)'] }] }, options:{ plugins:{legend:{display:false}}, scales:{ y:{ beginAtZero:true } } } });
    }
    // line
    const line = document.getElementById('ratingLineChart');
    if(line){
      new Chart(line, { type:'line', data:{ labels:labels, datasets:[{ data:ratings, borderColor:'rgba(124,77,255,0.98)', backgroundColor:'rgba(124,77,255,0.18)', tension:0.35, fill:true }] }, options:{ scales:{ y:{ min:1, max:5 } }, plugins:{legend:{display:false}} } });
    }
    // summary
    const totalEl = document.getElementById('totalFeedback');
    const avgEl = document.getElementById('avgRatingMain');
    if(totalEl) totalEl.innerText = data.length || 0;
    if(avgEl) avgEl.innerText = data.length ? (data.reduce((s,x)=>s+x.rating,0)/data.length).toFixed(1) : '0.0';
  } catch(e){ console.error(e); }
});
