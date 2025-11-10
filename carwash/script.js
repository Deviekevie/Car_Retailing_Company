
    // Preloader
    window.addEventListener('load', () => document.querySelector('.preloader').classList.add('fade'));

    // Mobile nav
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));

    // Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Scroll animations
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('show');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade').forEach(el => observer.observe(el));

    // Testimonials slider
    const quotes = [
      { text: "Royal Look turned my 5-year-old car into a showroom masterpiece. The attention to detail is simply unmatched!", author: "John Smith, BMW Owner" },
      { text: "My Mercedes has never looked better. Professional, punctual and worth every penny!", author: "Sarah Johnson, Mercedes Owner" },
      { text: "As a car enthusiast, I’m picky — Royal Look exceeded every expectation. Highly recommended!", author: "Michael Chen, Porsche Owner" }
    ];
    let idx = 0;
    document.querySelectorAll('.dot').forEach(dot => {
      dot.addEventListener('click', e => {
        idx = +e.target.dataset.index;
        updateQuote();
      });
    });
    function updateQuote() {
      document.getElementById('quote').textContent = quotes[idx].text;
      document.getElementById('author').textContent = `— ${quotes[idx].author}`;
      document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
    }
    setInterval(() => { idx = (idx + 1) % quotes.length; updateQuote(); }, 5000);

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        navLinks.classList.remove('active');
      });
    });
  
  /* Employee counter animation */
  const target = 27;
  const counter = document.getElementById('empCounter');
  let current = 0;
  const timer = setInterval(() => {
    counter.textContent = ++current;
    if (current === target) clearInterval(timer);
  }, 60);

  /* Modal controls */
  const modal = document.getElementById('applyModal');
  const roleNameSpan = document.getElementById('roleName');
  const subjectField = document.getElementById('subjectField');
  function openApplyModal(role) {
    roleNameSpan.textContent = role;
    subjectField.value = `Application for ${role}`;
    modal.style.display = 'flex';
  }
  function closeApplyModal() {
    modal.style.display = 'none';
  }
  window.onclick = (e) => { if (e.target === modal) closeApplyModal(); };