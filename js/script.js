// Portfolio Script with Collapsed Sidebar
document.addEventListener("DOMContentLoaded", function(){
  const menuToggle = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");
  const body = document.body;
  const content = document.querySelector('.content');
  const topbar = document.querySelector('.topbar');

  function toggleSidebar(){
    if(window.innerWidth > 768) {
      // Desktop: Toggle collapsed state
      const isCollapsed = sidebar.classList.toggle("collapsed");
      if(isCollapsed) {
        menuToggle.innerHTML = "☰";
        content.style.marginLeft = "80px";
        topbar.style.marginLeft = "80px";
      } else {
        menuToggle.innerHTML = "✕";
        content.style.marginLeft = "280px";
        topbar.style.marginLeft = "280px";
      }
    } else {
      // Mobile: Toggle open/close
      const isOpen = sidebar.classList.toggle("open");
      if(isOpen) {
        body.classList.add("menu-open");
        menuToggle.innerHTML = "✕";
      } else {
        body.classList.remove("menu-open");
        menuToggle.innerHTML = "☰";
      }
    }
  }

  if(menuToggle) {
    menuToggle.addEventListener("click", toggleSidebar);
  }

  document.addEventListener("click", function(e){
    if(window.innerWidth <= 768){
      if(!sidebar.contains(e.target) && !menuToggle.contains(e.target)){
        sidebar.classList.remove("open");
        body.classList.remove("menu-open");
        if(menuToggle) menuToggle.innerHTML = "☰";
      }
    }
  });

  window.addEventListener("resize", function(){
    if(window.innerWidth > 768){
      sidebar.classList.remove("open");
      body.classList.remove("menu-open");
      if(menuToggle) menuToggle.innerHTML = "☰";
      // Reset desktop layout
      if(!sidebar.classList.contains('collapsed')) {
        content.style.marginLeft = "280px";
        topbar.style.marginLeft = "280px";
      }
    } else {
      sidebar.classList.remove("collapsed");
      content.style.marginLeft = "0";
      topbar.style.marginLeft = "0";
    }
  });

  // Initialize proper button text
  if(menuToggle) {
    menuToggle.innerHTML = "☰";
  }

  const years = ["year","year2","year3","year4","year5","year6"];
  years.forEach(id => {
    const el = document.getElementById(id);
    if(el) el.textContent = new Date().getFullYear();
  });

  const contactForm = document.getElementById("contactForm");
  if(contactForm){
    contactForm.addEventListener("submit", function(e){
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const msgEl = document.getElementById("formMsg");

      msgEl.className = "form-msg";
      
      if(!name || !email || !message){
        msgEl.classList.add("error");
        msgEl.textContent = "Please fill all fields.";
        return;
      }
      
      msgEl.classList.add("success");
      msgEl.textContent = "Thank you! Message sent successfully.";
      contactForm.reset();
    });
  }
});
