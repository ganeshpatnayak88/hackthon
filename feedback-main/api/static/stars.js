// window.selectedRating = 0;
// function createStars(containerId='ratingStars'){
//   const container = document.getElementById(containerId); if(!container) return;
//   container.innerHTML = '';
//   for(let i=1;i<=5;i++){
//     const s = document.createElement('span'); s.className='star'; s.innerText='★'; s.dataset.val=i;
//     s.addEventListener('mouseenter', ()=> highlight(i));
//     s.addEventListener('mouseleave', resetStars);
//     s.addEventListener('click', ()=> { selectStars(i); });
//     container.appendChild(s);
//   }
//   resetStars();
// }
// function highlight(n){ const stars = document.querySelectorAll('#ratingStars .star'); stars.forEach((st,idx)=> st.classList.toggle('hover', idx < n)); }
// function resetStars(){ const stars = document.querySelectorAll('#ratingStars .star'); stars.forEach((st,idx)=> st.classList.toggle('selected', idx < (window.selectedRating||0))); }
// function selectStars(n){ window.selectedRating = n; resetStars(); window.dispatchEvent(new Event('rating-change')); }
// document.addEventListener('DOMContentLoaded', ()=> createStars());


window.selectedRating = 0;

function createStars(containerId='ratingStars'){
  const container = document.getElementById(containerId); 
  if(!container) return;
  container.innerHTML = '';
  for(let i=1;i<=5;i++){
    const s = document.createElement('span'); 
    s.className='star'; 
    s.innerText='★'; 
    s.dataset.val=i;
    s.addEventListener('mouseenter', ()=> highlight(i));
    s.addEventListener('mouseleave', resetStars);
    s.addEventListener('click', ()=> { selectStars(i); });
    container.appendChild(s);
  }
  resetStars();
}

function highlight(n){ 
  const stars = document.querySelectorAll('#ratingStars .star'); 
  stars.forEach((st,idx)=> st.classList.toggle('hover', idx < n)); 
}

function resetStars(){ 
  const stars = document.querySelectorAll('#ratingStars .star'); 
  stars.forEach((st,idx)=> {
    st.classList.remove('hover');
    st.classList.toggle('selected', idx < (window.selectedRating||0));
  }); 
}

function selectStars(n){ 
  window.selectedRating = n; 
  resetStars(); 
  window.dispatchEvent(new Event('rating-change')); 
}

// Initialize stars when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', ()=> createStars());
} else {
  createStars();
}
