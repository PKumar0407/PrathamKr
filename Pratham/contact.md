\<\!DOCTYPE html\>  
\<html lang="en"\>  
\<head\>  
  \<meta charset="UTF-8"\>  
  \<meta name="viewport" content="width=device-width, initial-scale=1.0"\>  
  \<title\>Contact — Pratham Kumar\</title\>  
  \<link rel="stylesheet" href="style.css"\>  
  \<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900\&family=DM+Sans:wght@300;400;500\&display=swap" rel="stylesheet"\>  
\</head\>  
\<body\>

  \<nav class="nav"\>  
    \<div class="nav-logo"\>PK\</div\>  
    \<ul class="nav-links"\>  
      \<li\>\<a href="index.html"\>Home\</a\>\</li\>  
      \<li\>\<a href="about.html"\>About\</a\>\</li\>  
      \<li\>\<a href="contact.html" class="active"\>Contact\</a\>\</li\>  
    \</ul\>  
  \</nav\>

  \<section class="page-hero"\>  
    \<div class="page-hero-bg-text"\>HELLO\</div\>  
    \<div class="page-hero-content"\>  
      \<p class="hero-label"\>— Let's Connect\</p\>  
      \<h1 class="page-title"\>Get In\<br\>\<span\>Touch\</span\>\</h1\>  
    \</div\>  
  \</section\>

  \<div class="contact-grid"\>

    \<div class="contact-info"\>  
      \<h2\>Let's work together\</h2\>  
      \<p\>Whether you're looking for a research collaborator, data science intern, or just want to connect — my inbox is always open.\</p\>

      \<div class="contact-cards"\>  
        \<div class="contact-card"\>  
          \<div class="contact-icon"\>✉\</div\>  
          \<div\>  
            \<div class="contact-card-label"\>Email\</div\>  
            \<a href="mailto:prathamkumar0407@gmail.com"\>prathamkumar0407@gmail.com\</a\>  
          \</div\>  
        \</div\>

        \<div class="contact-card"\>  
          \<div class="contact-icon"\>📞\</div\>  
          \<div\>  
            \<div class="contact-card-label"\>Phone\</div\>  
            \<a href="tel:+917011292970"\>+91 7011 2929 70\</a\>  
          \</div\>  
        \</div\>

        \<div class="contact-card"\>  
          \<div class="contact-icon"\>📍\</div\>  
          \<div\>  
            \<div class="contact-card-label"\>Location\</div\>  
            \<span\>Janakpuri, New Delhi — 110058\</span\>  
          \</div\>  
        \</div\>  
      \</div\>  
    \</div\>

    \<form class="contact-form" onsubmit="handleSubmit(event)"\>  
      \<div class="form-row"\>  
        \<div class="form-group"\>  
          \<label\>Your Name\</label\>  
          \<input type="text" placeholder="e.g. Rahul Sharma" required\>  
        \</div\>  
        \<div class="form-group"\>  
          \<label\>Your Email\</label\>  
          \<input type="email" placeholder="you@example.com" required\>  
        \</div\>  
      \</div\>

      \<div class="form-group"\>  
        \<label\>Subject\</label\>  
        \<input type="text" placeholder="Research Collaboration / Internship / Other" required\>  
      \</div\>

      \<div class="form-group"\>  
        \<label\>Message\</label\>  
        \<textarea rows="6" placeholder="Tell me about what you have in mind..." required\>\</textarea\>  
      \</div\>

      \<button type="submit" class="btn-primary" style="width:100%;justify-content:center;"\>  
        Send Message →  
      \</button\>

      \<div class="form-success" id="formSuccess"\>  
        ✓ Message sent\! I'll get back to you soon.  
      \</div\>  
    \</form\>

  \</div\>

  \<footer class="footer"\>  
    \<p\>© 2025 Pratham Kumar · New Delhi, India\</p\>  
    \<p\>\<a href="mailto:prathamkumar0407@gmail.com"\>prathamkumar0407@gmail.com\</a\>\</p\>  
  \</footer\>

  \<script src="script.js"\>\</script\>  
\</body\>  
\</html\>  
