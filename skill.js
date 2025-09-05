 const toggleBtn = document.getElementById('toggleMode');
    const body = document.body;
    const icon = toggleBtn.querySelector('i');

    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('light-mode');

      if(body.classList.contains('light-mode')){
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      }
    });

    // Optional: glow follows mouse
    window.addEventListener('mousemove', e => {
      body.style.setProperty('--x', e.clientX + 'px');
      body.style.setProperty('--y', e.clientY + 'px');
    });