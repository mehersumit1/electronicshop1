// Simple client-side auth demo for Mangesh Electronics
(function(){
  // Expose helper if needed
  function getUser(){
    try{ return JSON.parse(localStorage.getItem('mangesh_user')||'null'); }catch(e){return null}
  }

  function setUser(user){
    localStorage.setItem('mangesh_user', JSON.stringify(user));
  }

  function clearUser(){
    localStorage.removeItem('mangesh_user');
  }

  function renderUserArea(){
    const ua = document.getElementById('userArea');
    if(!ua) return;
    const user = getUser();
    if(user){
      ua.innerHTML = `
        <div class="user-area">
          <span class="user-name">Hi, ${escapeHtml(user.name||user.email.split('@')[0])}</span>
          <button id="logoutBtn" class="btn">Logout</button>
        </div>
      `;
      const logoutBtn = document.getElementById('logoutBtn');
      if(logoutBtn) logoutBtn.addEventListener('click',()=>{ clearUser(); renderUserArea(); });
    } else {
      ua.innerHTML = `<a href="login.html" id="loginLink" class="btn">Login</a>`;
    }
  }

  // small helper to avoid HTML injection in demo labels
  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c])); }

  // Wire up login form when present
  document.addEventListener('DOMContentLoaded', ()=>{
    renderUserArea();

    const form = document.getElementById('loginForm');
    if(form){
      const email = document.getElementById('email');
      const password = document.getElementById('password');
      const signinBtn = document.getElementById('signinBtn');
      const demoBtn = document.getElementById('demoBtn');

      form.addEventListener('submit', (e)=>{ e.preventDefault(); doSignin(); });
      signinBtn.addEventListener('click', (e)=>{ e.preventDefault(); doSignin(); });
      demoBtn.addEventListener('click', (e)=>{ e.preventDefault(); useDemo(); });

      function doSignin(){
        if(!email.value || !password.value){ alert('Please provide email and password'); return; }
        // demo-only: store user in localStorage
        setUser({ email: email.value, name: email.value.split('@')[0] });
        // redirect to index
        window.location.href = 'index.html';
      }

      function useDemo(){
        setUser({ email: 'demo@mangesh.com', name: 'DemoUser' });
        window.location.href = 'index.html';
      }
    }
  });

  // expose for manual use in console
  window.MangeshAuth = { getUser, setUser, clearUser };
})();
