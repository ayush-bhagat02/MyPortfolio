document.getElementById('year').textContent = new Date().getFullYear();

// 2. Dark / Light Theme Toggle
const htmlEl = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleMobileBtn = document.getElementById('theme-toggle-mobile');
const sunIcon = document.getElementById('theme-icon-sun');
const moonIcon = document.getElementById('theme-icon-moon');

function applyTheme(isDark) {
    htmlEl.classList.toggle('dark', isDark);
    sunIcon.classList.toggle('hidden', !isDark);
    moonIcon.classList.toggle('hidden', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches));

themeToggleBtn.addEventListener('click', () => applyTheme(!htmlEl.classList.contains('dark')));
themeToggleMobileBtn.addEventListener('click', () => applyTheme(!htmlEl.classList.contains('dark')));

// 3. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// 4. Blog Data (Easy to add or edit articles)
const blogPosts = [
    {
        id: 'react-hooks',
        category: 'React',
        date: 'Dec 15, 2026',
        readTime: '4 min read',
        title: 'React Hooks ko Asani se Samjhein: useState & useEffect',
        excerpt: 'Ek beginner-friendly guide jo batati hai ki modern React functional components mein state aur side-effects ko kaise manage karein.',
        paragraphs: [
            'React Hooks ne functional components ko bahut powerful bana diya hai. Ab simple state management ke liye class components likhne ki zaroorat nahi padti.',
            '1. useState: Jab bhi aapko UI mein koi value track karni ho jo user interaction se badalti hai (jaise counter, form input, ya dark mode toggle), tab useState use karein.',
            '2. useEffect: API se data fetch karne, event listeners lagane, ya localStorage sync karne jaise side-effects ke liye useEffect best hai. Empty dependency array [] dene se code sirf ek baar component mount hone par chalta hai.'
        ]
    },
    {
        id: 'tailwind-responsive',
        category: 'WebDev',
        date: 'Nov 28, 2026',
        readTime: '5 min read',
        title: 'Tailwind CSS se Fast & Responsive UI Kaise Banayein',
        excerpt: 'Utility-first CSS ka istemal karke bina extra stylesheets likhe mobile-first, clean aur modern web layouts design karne ke practical tips.',
        paragraphs: [
            'Tailwind CSS ek utility-first framework hai jo aapko seedha HTML/JSX mein classes likhkar design banane ki suvidha deta hai.',
            'Mobile-first approach: Pehle mobile screen ke liye base classes likhein (e.g., grid-cols-1), phir sm:, md:, aur lg: prefixes se badi screens ke layout adjust karein.',
            'Dark mode support bhi sirf dark: prefix lagakar seconds mein add kiya ja sakta hai.'
        ]
    },
    {
        id: 'http-vs-https',
        category: 'Networking',
        date: 'Nov 10, 2026',
        readTime: '6 min read',
        title: 'HTTP vs HTTPS: Web Security Kaise Kaam Karti Hai',
        excerpt: 'TLS encryption, SSL certificates aur browser-server handshake ka simple explanation jo har web developer ko pata hona chahiye.',
        paragraphs: [
            'HTTP data ko plain text mein bhejta hai, jise koi bhi beech mein padh ya badal sakta hai (Man-in-the-Middle attack).',
            'HTTPS mein TLS (Transport Layer Security) layer add hoti hai jo browser aur server ke beech saara data encrypt kar deti hai.',
            'Jab aap kisi site par padlock icon dekhte hain, iska matlab hai ki uska SSL/TLS certificate valid hai aur aapka connection secure hai.'
        ]
    }
];

const blogGrid = document.getElementById('blog-grid');
const blogListContainer = document.getElementById('blog-list-container');
const blogReaderContainer = document.getElementById('blog-reader-container');
const readerCategory = document.getElementById('reader-category');
const readerMeta = document.getElementById('reader-meta');
const readerTitle = document.getElementById('reader-title');
const readerContent = document.getElementById('reader-content');

// Render Blog Cards
blogGrid.innerHTML = blogPosts.map(post => `
            <article class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col hover:border-brand-500 transition-all shadow-sm">
                <div class="flex items-center justify-between text-xs mb-3">
                    <span class="px-2.5 py-1 rounded-full font-semibold bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">${post.category}</span>
                    <span class="text-slate-500 dark:text-slate-400">${post.date} &bull; ${post.readTime}</span>
                </div>
                <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug">${post.title}</h2>
                <p class="text-sm text-slate-600 dark:text-slate-400 mb-5 flex-1 leading-relaxed">${post.excerpt}</p>
                <button type="button" data-post-id="${post.id}" class="open-post-btn inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline w-fit">
                    Read Article &rarr;
                </button>
            </article>
        `).join('');

function showBlogReader(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) {
        blogReaderContainer.classList.add('hidden');
        blogListContainer.classList.remove('hidden');
        return;
    }
    readerCategory.textContent = post.category;
    readerMeta.textContent = `${post.date} • ${post.readTime}`;
    readerTitle.textContent = post.title;
    readerContent.innerHTML = post.paragraphs.map(p => `<p>${p}</p>`).join('');
    blogListContainer.classList.add('hidden');
    blogReaderContainer.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

blogGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-post-btn');
    if (btn) showBlogReader(btn.dataset.postId);
});

document.getElementById('back-to-blog-btn').addEventListener('click', () => {
    blogReaderContainer.classList.add('hidden');
    blogListContainer.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 5. SPA View Routing (Home, Resume, Blog) + Hash Support
const views = {
    home: document.getElementById('home-view'),
    resume: document.getElementById('resume-view'),
    blog: document.getElementById('blog-view')
};

function navigateTo(route, sectionId = null) {
    // Hide all views
    Object.values(views).forEach(v => v.classList.add('hidden'));

    // Show target view
    if (views[route]) {
        views[route].classList.remove('hidden');
    } else {
        views.home.classList.remove('hidden');
        route = 'home';
    }

    // Reset blog reader when navigating to Blog listing
    if (route === 'blog') {
        blogReaderContainer.classList.add('hidden');
        blogListContainer.classList.remove('hidden');
    }

    // Scroll to section inside Home or top of page
    if (route === 'home' && sectionId) {
        const target = document.getElementById(sectionId);
        if (target) {
            setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 30);
            return;
        }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Intercept nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const route = link.dataset.route || 'home';
        const section = link.dataset.section || null;
        const newHash = section ? `#${section}` : `#${route}`;
        history.pushState(null, '', newHash);
        navigateTo(route, section);
    });
});

// Handle browser back/forward or direct hash load
function handleHashRoute() {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'resume') {
        navigateTo('resume');
    } else if (hash === 'blog') {
        navigateTo('blog');
    } else if (['about', 'skills', 'projects', 'contact'].includes(hash)) {
        navigateTo('home', hash);
    } else {
        navigateTo('home');
    }
}
window.addEventListener('popstate', handleHashRoute);
handleHashRoute();

// 6. Print / Download Resume
document.getElementById('print-resume-btn').addEventListener('click', () => {
    window.print();
});

// 7. Contact Form Inline Feedback

const form = document.getElementById('contact-form');
const submitBtn = form.querySelector('button[type="submit"]');
const feedback = document.getElementById('form-feedback');
const closeFeedback = document.getElementById('close-feedback');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    formData.append(
        "access_key",
        "720814c4-3efa-46cb-ba10-4f1ff2304686"
    );

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    feedback.classList.add('hidden');

    try {
        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (response.ok && data.success) {
            feedback.querySelector('span').textContent =
                "Thank you! Your message has been sent successfully.";

            feedback.classList.remove('hidden');
            form.reset();

        } else {
            throw new Error(data.message || "Submission failed.");
        }

    } catch (error) {
        feedback.querySelector('span').textContent =
            error.message || "Something went wrong. Please try again.";

        feedback.classList.remove('hidden');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

closeFeedback.addEventListener('click', () => {
    feedback.classList.add('hidden');
});
