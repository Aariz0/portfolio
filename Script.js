// Basic interactivity: theme toggle, year, simple form validation and smooth scroll
document.addEventListener('DOMContentLoaded', function(){
	const themeToggle = document.getElementById('themeToggle');
	const yearEl = document.getElementById('year');
	const form = document.getElementById('contactForm');

	// set year
	if(yearEl) yearEl.textContent = new Date().getFullYear();

	// theme toggle
	themeToggle && themeToggle.addEventListener('click', ()=>{
		document.body.classList.toggle('light');
		themeToggle.textContent = document.body.classList.contains('light') ? '🌙' : '🌞';
	});

	// smooth scroll for internal links
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click', function(e){
			const target = document.querySelector(this.getAttribute('href'));
			if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
		});
	});

	// simple form validation and fake submit
	if(form){
		form.addEventListener('submit', function(e){
			e.preventDefault();
			const name = form.name.value.trim();
			const email = form.email.value.trim();
			const message = form.message.value.trim();
			if(!name || !email || !message){
				alert('Please complete all fields.');
				return;
			}
			// fake success
			alert('Thanks ' + name + '! Your message was received (demo).');
			form.reset();
		});
	}

	// warn on placeholder project links
	document.querySelectorAll('a[data-placeholder]').forEach(a=>{
		a.addEventListener('click', function(e){
			e.preventDefault();
			alert('This is a placeholder link. Replace the href with your project URL (live demo or repo).');
		});
	});
});

