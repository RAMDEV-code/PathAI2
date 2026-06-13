/* ==========================================================================
   PathAI - Core Frontend Logic & Interactive Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

// Global State
const STATE = {
    user: {
        name: "Devin Alabi",
        level: 5,
        xp: 2450,
        xpNext: 3000,
        streak: 12,
        skills: ["Python", "SQL", "UX Research"],
        goal: "Data Scientist",
        education: "Graduate"
    },
    currentView: "dashboard",
    theme: "dark"
};

// Database Mocking
const DATABASE = {
    courses: [
        { id: 1, title: "Neural Networks & Deep Learning Core", category: "ai", progress: 85, difficulty: "Advanced", duration: "18h", xp: 450, banner: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=280" },
        { id: 2, title: "Python Data Analysis & Pandas masterclass", category: "data", progress: 92, difficulty: "Intermediate", duration: "12h", xp: 300, banner: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=280" },
        { id: 3, title: "Advanced SQL & Database Normalization", category: "data", progress: 60, difficulty: "Intermediate", duration: "8h", xp: 200, banner: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=280" },
        { id: 4, title: "Futuristic UI Systems & Glassmorphism Design", category: "design", progress: 15, difficulty: "Beginner", duration: "6h", xp: 150, banner: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=280" },
        { id: 5, title: "Cybersecurity Basics & Threat Vector Analysis", category: "cybersecurity", progress: 0, difficulty: "Beginner", duration: "10h", xp: 250, banner: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=280" },
        { id: 6, title: "Product Launch Strategy & Growth Metrics", category: "business", progress: 0, difficulty: "Intermediate", duration: "9h", xp: 200, banner: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=280" },
        { id: 7, title: "React 19 & Next.js App Router Architecture", category: "technology", progress: 40, difficulty: "Advanced", duration: "15h", xp: 400, banner: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=280" },
        { id: 8, title: "Generative AI Prompt Engineering Frameworks", category: "ai", progress: 100, difficulty: "Beginner", duration: "4h", xp: 120, banner: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&q=80&w=280" }
    ],
    challenges: [
        { id: 1, title: "Build a Portfolio Website", difficulty: "Easy", xp: 200, deadline: "3 Days left", status: "completed", desc: "Design and implement a futuristic personal homepage using HTML, modular CSS, and simple interactivity triggers." },
        { id: 2, title: "Design a Mobile Wallet App", difficulty: "Medium", xp: 350, deadline: "5 Days left", status: "pending", desc: "Prototype a fintech wallet showing transaction details, glass card balances, and custom visual charts." },
        { id: 3, title: "Create a Data Dashboard", difficulty: "Medium", xp: 400, deadline: "Expired", status: "pending", desc: "Load custom JSON files into a responsive grid with dynamic filtering and key performance bar charts." },
        { id: 4, title: "Build an AI Chatbot Interface", difficulty: "Hard", xp: 500, deadline: "10 Days left", status: "pending", desc: "Create an adaptive messaging workspace with automated reply simulations, templates, and full drawer sidebars." }
    ],
    opportunities: [
        { id: 1, title: "Remote Associate Frontend Developer", org: "Stripe Inc.", type: "Remote Job", score: 94, location: "Global (Remote)", req: "Validated completion of Web Portfolio Challenge, 200+ hours learning core CSS, JS.", link: "Apply Now" },
        { id: 2, title: "Graduate AI Research Fellowship", org: "DeepMind Academy", type: "Fellowship", score: 88, location: "London / Hybrid", req: "Level 10 Career Master standing, verified score in Neural Networks courses.", link: "Access Fellowship" },
        { id: 3, title: "Emerging Tech Leader Scholarship", org: "Future Africa Foundation", type: "Scholarship", score: 91, location: "Lagos, Nigeria", req: "Undergraduate status, minimum 1000 XP in design or technology tracks.", link: "Unlock Grant" },
        { id: 4, title: "Lagos FinTech Hackathon Competition", org: "Interswitch Group", type: "Competition", score: 85, location: "Lagos (Onsite)", req: "Open team registration. verified intermediate project builds.", link: "Register Team" },
        { id: 5, title: "Junior Cloud Infrastructure Architect", org: "AWS Nigeria", type: "Remote Job", score: 79, location: "Nigeria / Remote", req: "AWS foundations verified certificate, active Git profile integration.", link: "Apply Now" }
    ],
    posts: [
        { author: "Zainab Ibrahim", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100", role: "UX Designer", content: "Just completed the Glassmorphic Design track! Awarded 150 XP. The galaxy roadmap helped map exactly which Figma modules were required.", time: "10 mins ago", likes: 14, comments: 3 },
        { author: "Chinedu Okafor", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100", role: "AI Engineer", content: "PathAI evaluation console was super helpful on my latest chatbot challenge. Got flagged for modular JS organization. Rewriting it now to get the full XP!", time: "2 hrs ago", likes: 28, comments: 8 },
        { author: "Amina Yusuf", avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=100", role: "Graduate Student", content: "Matched with stripe for the Junior position! Interview starts next week. Highly recommend verifying your project links inside settings.", time: "1 day ago", likes: 52, comments: 15 }
    ],
    leaderboards: {
        xp: [
            { rank: 1, name: "Tunde Cole", level: 12, score: "14,820 XP", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" },
            { rank: 2, name: "Zainab Ibrahim", level: 8, score: "7,450 XP", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" },
            { rank: 3, name: "Devin Alabi", level: 5, score: "2,450 XP", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" },
            { rank: 4, name: "Amina Yusuf", level: 4, score: "1,980 XP", avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=100" }
        ],
        builders: [
            { rank: 1, name: "Tunde Cole", level: 12, score: "9 Challenges", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" },
            { rank: 2, name: "Chinedu Okafor", level: 7, score: "5 Challenges", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" },
            { rank: 3, name: "Devin Alabi", level: 5, score: "3 Challenges", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" }
        ]
    },
    galaxyMaps: {
        "Data Scientist": {
            timeframe: "2.5 Years",
            salary: "$75,000 - $145,000",
            milestone: "Machine Learning models",
            nodes: [
                { id: "DS1", label: "Python Basics", x: 15, y: 50, completed: true, details: "Syntax, data structures, scripts." },
                { id: "DS2", label: "SQL Querying", x: 32, y: 30, completed: true, details: "Joins, Aggregations, Subqueries." },
                { id: "DS3", label: "Math & Stats", x: 32, y: 70, completed: true, details: "Probability, Linear Algebra, stats." },
                { id: "DS4", label: "Pandas & Numpy", x: 50, y: 50, completed: false, details: "Dataframe operations, manipulation." },
                { id: "DS5", label: "Machine Learning", x: 70, y: 30, completed: false, details: "Scikit-Learn, Supervised, Unsupervised models." },
                { id: "DS6", label: "Data Pipelines", x: 70, y: 70, completed: false, details: "Airflow, ETL structuring, data pools." },
                { id: "DS7", label: "Deep Learning Architect", x: 90, y: 50, completed: false, details: "PyTorch neural networks, modeling." }
            ],
            connections: [
                ["DS1", "DS2"], ["DS1", "DS3"], ["DS2", "DS4"], ["DS3", "DS4"],
                ["DS4", "DS5"], ["DS4", "DS6"], ["DS5", "DS7"], ["DS6", "DS7"]
            ]
        },
        "UX Designer": {
            timeframe: "1.8 Years",
            salary: "$65,000 - $120,000",
            milestone: "Interactive Design Systems",
            nodes: [
                { id: "UX1", label: "Figma Fundamentals", x: 15, y: 50, completed: true, details: "Vectors, groups, frames, prototypes." },
                { id: "UX2", label: "Visual Principles", x: 35, y: 30, completed: true, details: "Typography, color theory, layout grids." },
                { id: "UX3", label: "UX Research Core", x: 35, y: 70, completed: true, details: "User interviews, persona creation." },
                { id: "UX4", label: "Wireframing Systems", x: 55, y: 50, completed: false, details: "Low-fi structural mockups." },
                { id: "UX5", label: "Design Systems", x: 75, y: 30, completed: false, details: "Reusable components, variants, properties." },
                { id: "UX6", label: "User Testing", x: 75, y: 70, completed: false, details: "Usability metrics, Heatmaps analysis." },
                { id: "UX7", label: "Design Director", x: 90, y: 50, completed: false, details: "Product lifecycle, roadmap leadership." }
            ],
            connections: [
                ["UX1", "UX2"], ["UX1", "UX3"], ["UX2", "UX4"], ["UX3", "UX4"],
                ["UX4", "UX5"], ["UX4", "UX6"], ["UX5", "UX7"], ["UX6", "UX7"]
            ]
        },
        "Cybersecurity Analyst": {
            timeframe: "3 Years",
            salary: "$80,000 - $160,000",
            milestone: "Penetration Testing & Security Audits",
            nodes: [
                { id: "CY1", label: "Network Basics", x: 15, y: 50, completed: false, details: "TCP/IP, ports, DNS lookup." },
                { id: "CY2", label: "Linux Systems", x: 35, y: 30, completed: false, details: "Command-line tools, file rights." },
                { id: "CY3", label: "Threat Assessment", x: 35, y: 70, completed: false, details: "Vector analyses, common exploits." },
                { id: "CY4", label: "SIEM Operations", x: 55, y: 50, completed: false, details: "Logs scanning, monitoring systems." },
                { id: "CY5", label: "Ethical Hacking", x: 75, y: 30, completed: false, details: "Nmap port diagnostics, vulnerabilities mapping." },
                { id: "CY6", label: "Incident Response", x: 75, y: 70, completed: false, details: "Mitigation, documentation of breaches." },
                { id: "CY7", label: "Security Architect", x: 90, y: 50, completed: false, details: "Crypto engineering, cloud policy models." }
            ],
            connections: [
                ["CY1", "CY2"], ["CY1", "CY3"], ["CY2", "CY4"], ["CY3", "CY4"],
                ["CY4", "CY5"], ["CY4", "CY6"], ["CY5", "CY7"], ["CY6", "CY7"]
            ]
        }
    }
};

// Application Bootloader
function initApp() {
    setupRouter();
    setupMobileMenu();
    setupParticles();
    setupThemeSwitch();
    setupHUD();
    setupSuggestedPrompts();
    setupSimulator();
    setupLearningHub();
    setupProjects();
    setupCertifications();
    setupOpportunities();
    setupCommunity();
    setupSettings();
    setupDropdowns();

    // Default trigger for galaxy map
    document.getElementById('btn-generate-galaxy').click();
}

// Global HUD Counters
function setupHUD() {
    document.getElementById('header-streak-count').innerText = `${STATE.user.streak} Days`;
    document.getElementById('header-xp-count').innerText = `${STATE.user.xp.toLocaleString()} XP`;
}

// XP State Updater
function addXP(amount, reason) {
    STATE.user.xp += amount;
    
    // Level Up validation
    if (STATE.user.xp >= STATE.user.xpNext) {
        STATE.user.level += 1;
        STATE.user.xp = STATE.user.xp - STATE.user.xpNext;
        STATE.user.xpNext = Math.round(STATE.user.xpNext * 1.25);
        showToast(`🎉 Level Up! You are now Level ${STATE.user.level}: Builder`, "gold");
    } else {
        showToast(`+${amount} XP: ${reason}`);
    }

    // Refresh UI elements
    setupHUD();
    
    // Update mini-profile
    document.querySelector('.profile-level-badge').innerText = `Lvl ${STATE.user.level} Builder`;
    document.querySelector('.xp-text-wrapper span:first-child').innerText = `XP: ${STATE.user.xp.toLocaleString()} / ${STATE.user.xpNext.toLocaleString()}`;
    const xpPercent = Math.min(100, Math.round((STATE.user.xp / STATE.user.xpNext) * 100));
    document.querySelector('.xp-text-wrapper span.gold-text').innerText = `${xpPercent}%`;
    document.querySelector('.xp-bar-fill').style.width = `${xpPercent}%`;
}

// Toast Alert System
function showToast(message, type = "normal") {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'gold' ? 'toast-gold' : ''}`;
    
    const icon = document.createElement('i');
    icon.setAttribute('data-lucide', type === 'gold' ? 'award' : 'sparkles');
    
    const span = document.createElement('span');
    span.innerText = message;
    
    toast.appendChild(icon);
    toast.appendChild(span);
    container.appendChild(toast);
    
    lucide.createIcons();
    
    // Trigger slide-in animation
    setTimeout(() => toast.classList.add('show'), 50);
    
    // Remove element
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// Dropdown Menus Manager (Notifications / Profile)
function setupDropdowns() {
    const notiBtn = document.getElementById('notifications-btn');
    const notiPanel = document.getElementById('notifications-panel');
    const profileTrigger = document.getElementById('profile-dropdown-trigger');

    notiBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notiPanel.classList.toggle('active');
        document.querySelector('.badge-dot')?.remove(); // Clear unread dot
    });

    profileTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        // Redirect to settings view for simplicity
        navigateToView('settings');
    });

    // Close open panels on body click
    document.addEventListener('click', () => {
        notiPanel.classList.remove('active');
    });

    notiPanel.addEventListener('click', (e) => e.stopPropagation());
}

// SPA Routing Controller
function setupRouter() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    function handleHashChange() {
        const hash = window.location.hash.substring(1) || 'dashboard';
        navigateToView(hash);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const viewId = link.getAttribute('data-view');
            window.location.hash = viewId;
        });
    });

    // Handle dashboard link button redirect triggers
    document.querySelectorAll('.nav-trigger-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            window.location.hash = target;
        });
    });

    window.addEventListener('hashchange', handleHashChange);
    // Trigger initial load
    handleHashChange();
}

function navigateToView(viewId) {
    const sections = document.querySelectorAll('.workspace-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Match targeting container
    const targetSection = document.getElementById(`view-${viewId}`);
    if (!targetSection) return;

    sections.forEach(s => s.classList.remove('active'));
    targetSection.classList.add('active');

    // Update active class on links
    navLinks.forEach(link => {
        if (link.getAttribute('data-view') === viewId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update title text
    const titleMap = {
        'dashboard': 'Dashboard',
        'ai-assistant': 'AI Career Assistant',
        'career-simulator': 'Career Simulator Matrix',
        'learning-hub': 'PathAI Curriculum Learning Hub',
        'projects': 'Gamified Project Challenges',
        'certifications': 'Verified Credentials Portfolio',
        'progress-tracker': 'Progress Mastery Tracker',
        'opportunities': 'Opportunity Matching Engine',
        'community': 'Global Developers Study Hub',
        'settings': 'System Control Preferences'
    };

    document.getElementById('current-view-title').innerText = titleMap[viewId] || 'Workspace';
    STATE.currentView = viewId;

    // Reset particles on page switch to distribute vectors
    setupParticles();
}

// Mobile drawer controls
function setupMobileMenu() {
    const toggleBtn = document.getElementById('mobile-toggle-btn');
    const closeBtn = document.getElementById('close-sidebar-btn');
    const sidebar = document.getElementById('app-sidebar');

    toggleBtn.addEventListener('click', () => {
        sidebar.classList.add('mobile-open');
    });

    closeBtn.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
    });

    // Close side panel when navigating to a view on mobile
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('mobile-open');
        });
    });
}

// Theme Switch Logic
function setupThemeSwitch() {
    const darkBtn = document.getElementById('theme-dark-btn');
    const lightBtn = document.getElementById('theme-light-btn');
    const optDark = document.getElementById('theme-opt-dark');
    const optLight = document.getElementById('theme-opt-light');
    const body = document.body;

    function applyTheme(theme) {
        if (theme === 'light') {
            body.classList.add('light-theme');
            body.classList.remove('dark-theme');
            darkBtn.classList.remove('active');
            lightBtn.classList.add('active');
            optDark.classList.remove('active');
            optLight.classList.add('active');
            STATE.theme = 'light';
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            darkBtn.classList.add('active');
            lightBtn.classList.remove('active');
            optDark.classList.add('active');
            optLight.classList.remove('active');
            STATE.theme = 'dark';
        }
        setupParticles(); // Redraw canvas with theme color alignment
    }

    darkBtn.addEventListener('click', () => applyTheme('dark'));
    lightBtn.addEventListener('click', () => applyTheme('light'));
    optDark.addEventListener('click', () => applyTheme('dark'));
    optLight.addEventListener('click', () => applyTheme('light'));
}

// Canvas Particle Engine (Neural network graphics background)
function setupParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const particles = [];
    const maxParticles = width < 768 ? 30 : 75;
    
    // Choose particle colors matching theme
    const primaryGreen = STATE.theme === 'dark' ? '#00E676' : '#006C3D';
    const goldAccent = STATE.theme === 'dark' ? '#FFD700' : '#D4AF37';

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
            this.color = Math.random() > 0.85 ? goldAccent : primaryGreen;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce on canvas edges
            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = STATE.theme === 'dark' 
                        ? `rgba(0, 230, 118, ${0.12 * (1 - dist/120)})`
                        : `rgba(0, 108, 61, ${0.08 * (1 - dist/120)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
    }

    let animationId;
    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawConnections();
        animationId = requestAnimationFrame(animate);
    }
    
    // Clear potential parallel loops
    if (window.particleAnimationId) cancelAnimationFrame(window.particleAnimationId);
    window.particleAnimationId = animationId = requestAnimationFrame(animate);
}

// 1. DASHBOARD - VISUALIZE YOUR FUTURE GALAXY MAP GENERATOR
const btnGenGalaxy = document.getElementById('btn-generate-galaxy');
btnGenGalaxy.addEventListener('click', () => {
    const inputCareer = document.getElementById('galaxy-career-input').value.trim();
    if (!inputCareer) return;

    // Check database mock matching or build fallback template
    let dataset = DATABASE.galaxyMaps[inputCareer];
    
    if (!dataset) {
        // Fallback procedural builder
        dataset = {
            timeframe: `${(Math.random() * 2 + 1.5).toFixed(1)} Years`,
            salary: `$${Math.round(45 + Math.random()*20)}K - $${Math.round(110 + Math.random()*50)}K`,
            milestone: `${inputCareer} Core Architecture`,
            nodes: [
                { id: "G1", label: "Fundamental Concepts", x: 15, y: 50, completed: true, details: "Syntax, environment configurations, base rules." },
                { id: "G2", label: "Logic Structuring", x: 35, y: 30, completed: true, details: "Functions, loops, parameters validation." },
                { id: "G3", label: "Toolchain Tools", x: 35, y: 70, completed: false, details: "Terminal scripts, code packaging pipelines." },
                { id: "G4", label: "Primary API Interfaces", x: 55, y: 50, completed: false, details: "Rest APIs, schema specifications, serialization." },
                { id: "G5", label: "Functional Projects", x: 75, y: 30, completed: false, details: "Web interface assembly, database connectors." },
                { id: "G6", label: "System Optimization", x: 75, y: 70, completed: false, details: "Audits logs, cache layers, structures profiling." },
                { id: "G7", label: `Lead ${inputCareer}`, x: 92, y: 50, completed: false, details: "Staff architecture, release cycles deployment." }
            ],
            connections: [
                ["G1", "G2"], ["G1", "G3"], ["G2", "G4"], ["G3", "G4"],
                ["G4", "G5"], ["G4", "G6"], ["G5", "G7"], ["G6", "G7"]
            ]
        };
    }

    // Toggle view components
    document.getElementById('galaxy-map-placeholder').style.display = 'none';
    document.getElementById('galaxy-canvas-wrapper').style.display = 'block';
    document.getElementById('galaxy-details-grid').style.display = 'grid';

    // Renders data values
    document.getElementById('galaxy-meta-title').innerText = `${inputCareer} Core Galaxy Map`;
    document.getElementById('galaxy-timeframe').innerText = dataset.timeframe;
    document.getElementById('galaxy-salary').innerText = dataset.salary;
    document.getElementById('galaxy-milestone').innerText = dataset.milestone;

    renderGalaxyMap(dataset);
    showToast(`🌌 Generated Galaxy Map for ${inputCareer}!`);
});

// Render nodes in absolute box with SVG linking lines
function renderGalaxyMap(data) {
    const visualizer = document.getElementById('galaxy-visualizer');
    const svg = document.getElementById('galaxy-svg-connections');
    
    // Clear nodes except connection SVG
    const nodes = visualizer.querySelectorAll('.galaxy-node');
    nodes.forEach(n => n.remove());

    // Update lines canvas bounds
    const rect = visualizer.getBoundingClientRect();
    const width = rect.width || 750;
    const height = rect.height || 330;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.innerHTML = ''; // Reset path drawings

    // Render connection paths
    data.connections.forEach(conn => {
        const fromNode = data.nodes.find(n => n.id === conn[0]);
        const toNode = data.nodes.find(n => n.id === conn[1]);
        if (!fromNode || !toNode) return;

        const x1 = (fromNode.x / 100) * width;
        const y1 = (fromNode.y / 100) * height;
        const x2 = (toNode.x / 100) * width;
        const y2 = (toNode.y / 100) * height;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} C ${(x1+x2)/2} ${y1}, ${(x1+x2)/2} ${y2}, ${x2} ${y2}`);
        
        // Dynamic green stroke for finished connection
        const activeLink = fromNode.completed && toNode.completed;
        path.setAttribute('stroke', activeLink ? '#00E676' : 'rgba(255,255,255,0.06)');
        path.setAttribute('stroke-width', activeLink ? '3.5' : '1.5');
        path.setAttribute('fill', 'none');
        
        if (activeLink) {
            path.setAttribute('stroke-dasharray', '8, 8');
            path.innerHTML = `<animate attributeName="stroke-dashoffset" values="50;0" dur="4s" repeatCount="indefinite" />`;
        }

        svg.appendChild(path);
    });

    // Render HTML Node components
    data.nodes.forEach(node => {
        const el = document.createElement('div');
        el.className = `galaxy-node ${node.completed ? 'completed' : ''} ${node.id.includes('7') ? 'gold-node' : ''}`;
        el.style.left = `${node.x}%`;
        el.style.top = `${node.y}%`;
        el.style.transform = 'translate(-50%, -50%)';

        const indexNum = node.id.replace(/^\D+/g, '');
        el.innerHTML = `<span>${indexNum}</span><div class="galaxy-node-label">${node.label}</div>`;

        // Interactive trigger: tooltip display on click
        el.addEventListener('click', () => {
            showToast(`📍 Node ${indexNum}: ${node.label} - ${node.details}`);
        });

        visualizer.appendChild(el);
    });
}

// Galaxy zoom control mockups
let galaxyZoom = 1;
document.getElementById('galaxy-zoom-in').addEventListener('click', () => {
    galaxyZoom = Math.min(1.3, galaxyZoom + 0.1);
    document.getElementById('galaxy-visualizer').style.transform = `scale(${galaxyZoom})`;
});
document.getElementById('galaxy-zoom-out').addEventListener('click', () => {
    galaxyZoom = Math.max(0.8, galaxyZoom - 0.1);
    document.getElementById('galaxy-visualizer').style.transform = `scale(${galaxyZoom})`;
});

// 2. AI CAREER ASSISTANT - CONVERSATION CHAT CONTROLS
const chatSubmitBtn = document.getElementById('chat-submit-btn');
const chatInput = document.getElementById('chat-input');
const chatViewport = document.getElementById('chat-feed-viewport');
const chatTypingIndicator = document.getElementById('chat-typing-indicator');

chatSubmitBtn.addEventListener('click', handleUserChatMessage);
chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleUserChatMessage();
});

function handleUserChatMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    appendChatMessage(text, 'user');
    chatInput.value = '';
    
    // Show AI status typing indicator
    chatTypingIndicator.style.display = 'flex';
    chatViewport.scrollTop = chatViewport.scrollHeight;

    setTimeout(() => {
        simulateAIResponse(text);
    }, 1500);
}

function appendChatMessage(content, sender) {
    const msg = document.createElement('div');
    msg.className = `chat-message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.innerHTML = sender === 'assistant' ? '<i data-lucide="bot"></i>' : '<i data-lucide="user"></i>';
    
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    
    if (typeof content === 'string') {
        bubble.innerHTML = `<p>${content}</p>`;
    } else {
        // Appends raw DOM nodes
        bubble.appendChild(content);
    }
    
    msg.appendChild(avatar);
    msg.appendChild(bubble);
    chatViewport.appendChild(msg);
    
    lucide.createIcons();
    chatViewport.scrollTop = chatViewport.scrollHeight;
}

// Suggested prompt chips triggers
function setupSuggestedPrompts() {
    document.querySelectorAll('.prompt-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const promptText = chip.getAttribute('data-prompt');
            chatInput.value = promptText;
            handleUserChatMessage();
        });
    });
}

// AI response engine containing custom cards formatting
function simulateAIResponse(query) {
    chatTypingIndicator.style.display = 'none';
    
    // Check keyword prompts
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('suit') || lowerQuery.includes('what career')) {
        const card = createAICareerCard("Product Designer", 96, "$60,000 - $120,000", "High", ["Figma UI Design", "Product Strategy", "User Testing"], ["Learn UI Patterns", "Build Prototype Portfolio", "Internship", "Junior Designer"]);
        appendChatMessage("Based on your background in UX Research and SQL elements, I have matching metrics for a transition to **Product Design**. Overlap rates are very strong.", 'assistant');
        appendChatMessage(card, 'assistant');
    } else if (lowerQuery.includes('data scientist') || lowerQuery.includes('data science')) {
        const card = createAICareerCard("Data Scientist", 92, "$85,000 - $175,000", "Critical", ["Python Math", "SQL Querying", "Pandas", "PyTorch"], ["Learn Math & Stats", "Build Custom Algorithms", "Data Internship", "Junior Data Scientist"]);
        appendChatMessage("For **Data Science**, your level is already intermediate due to Python and SQL completions. Here is your target matching analysis:", 'assistant');
        appendChatMessage(card, 'assistant');
        addXP(50, "Simulated Career Query");
    } else if (lowerQuery.includes('skills') || lowerQuery.includes('2026')) {
        appendChatMessage("In **2026**, the core skill priorities are shifting towards: <br>1. **AI Orchestration**: API integration, Vector DBs.<br>2. **Security Audits**: Decoupled cloud architectures protection.<br>3. **Figma UI/UX Systems**: Advanced components modeling.", 'assistant');
    } else if (lowerQuery.includes('remote')) {
        appendChatMessage("I found **3 active Remote matches** matching your profiles. These include: <br>1. **Remote Associate Frontend Dev** at Stripe Inc. (94% match rating)<br>2. **Junior Infrastructure Architect** at AWS Nigeria (79% match rating).", 'assistant');
    } else {
        // Fallback response template
        const card = createAICareerCard("Cloud Systems Engineer", 84, "$90,000 - $155,000", "High", ["Docker", "Kubernetes", "AWS Fundamentals"], ["Systems Basics", "Docker Containers", "AWS Certifications", "DevOps Engineer"]);
        appendChatMessage("Interesting query. I scanned our catalog metrics and resolved high compatibility parameters with **Cloud Systems Engineering**:", 'assistant');
        appendChatMessage(card, 'assistant');
    }
}

// Programmatic structure generator for premium AI cards
function createAICareerCard(title, matchScore, salary, demand, skills, steps) {
    const el = document.createElement('div');
    el.className = 'ai-recommendation-card';
    
    let skillsTags = '';
    skills.forEach(s => {
        skillsTags += `<span class="skill-tag-check"><i data-lucide="check-circle-2"></i>${s}</span>`;
    });
    
    let stepsList = '';
    steps.forEach((st, idx) => {
        stepsList += `<li><span class="step-num-bullet">${idx+1}</span><span>${st}</span></li>`;
    });

    el.innerHTML = `
        <div class="ai-card-header">
            <span class="ai-card-title">${title}</span>
            <span class="match-score-badge">${matchScore}% Overlap</span>
        </div>
        <div class="ai-card-metrics">
            <div class="ai-metric-item">
                <h5>Salary Projection</h5>
                <span class="gold-text">${salary}</span>
            </div>
            <div class="ai-metric-item">
                <h5>Demand Growth</h5>
                <span class="text-green">${demand}</span>
            </div>
        </div>
        <div class="form-group">
            <label>Required Skills Checked</label>
            <div class="skills-check-list">${skillsTags}</div>
        </div>
        <div class="form-group">
            <label>Suggested Transition Milestones</label>
            <ul class="roadmap-ordered-steps">${stepsList}</ul>
        </div>
    `;
    
    return el;
}

// 3. CAREER SIMULATOR ACTIONS
function setupSimulator() {
    const slider = document.getElementById('sim-experience');
    const displayVal = document.getElementById('experience-val-display');
    const runBtn = document.getElementById('btn-run-simulation');

    slider.addEventListener('input', () => {
        const val = slider.value;
        let lvl = "Entry";
        if (val >= 3 && val < 7) lvl = "Intermediate";
        if (val >= 7 && val < 12) lvl = "Senior";
        if (val >= 12) lvl = "Expert";
        
        displayVal.innerText = `${val} Years (${lvl})`;
    });

    runBtn.addEventListener('click', () => {
        const career = document.getElementById('sim-career').value;
        const country = document.getElementById('sim-country').value;
        const exp = parseInt(slider.value);

        // Update badge UI
        document.getElementById('sim-badge-career').innerText = `${career} in ${country}`;

        // Compute simulated outputs
        let baseSalary = 45000;
        if (career.includes('AI') || career.includes('Solutions')) baseSalary = 60000;
        if (career.includes('Designer')) baseSalary = 40000;

        // Multiply by geographic multiplier
        let geoMult = 1.0;
        if (country === 'Nigeria') geoMult = 0.35; // local rates
        if (country === 'United Kingdom') geoMult = 0.9;
        if (country === 'Remote Global') geoMult = 1.15;

        // Add experience curve compounding
        const compoundingFactor = 1 + (exp * 0.12);
        const projectedSalary = Math.round(baseSalary * geoMult * compoundingFactor);

        // Render Projected Salary
        const salarySymbol = country === 'United Kingdom' ? '£' : '$';
        const formattedSalary = country === 'Nigeria' 
            ? `₦${(projectedSalary * 1200).toLocaleString()}` // Mock NGN mapping
            : `${salarySymbol}${projectedSalary.toLocaleString()}`;

        document.getElementById('sim-salary-val').innerText = formattedSalary;

        // Ladder bounds mapping
        const beginnerVal = Math.round(baseSalary * geoMult);
        const interVal = Math.round(baseSalary * geoMult * 1.5);
        const seniorVal = Math.round(baseSalary * geoMult * 2.2);

        document.getElementById('ladder-beg').querySelector('.step-val').innerText = `${salarySymbol}${Math.round(beginnerVal/1000)}K`;
        document.getElementById('ladder-int').querySelector('.step-val').innerText = `${salarySymbol}${Math.round(interVal/1000)}K`;
        document.getElementById('ladder-sen').querySelector('.step-val').innerText = `${salarySymbol}${Math.round(seniorVal/1000)}K`;

        // Highlight Active Ladder Step
        document.getElementById('ladder-beg').classList.remove('active');
        document.getElementById('ladder-int').classList.remove('active');
        document.getElementById('ladder-sen').classList.remove('active');

        if (exp < 3) {
            document.getElementById('ladder-beg').classList.add('active');
        } else if (exp >= 3 && exp < 8) {
            document.getElementById('ladder-int').classList.add('active');
        } else {
            document.getElementById('ladder-sen').classList.add('active');
        }

        // Demand parameters
        let demandPercent = 82;
        if (career.includes('AI')) demandPercent = 95;
        if (career.includes('Cybersecurity')) demandPercent = 90;

        // Radial gauge stroke offset computations
        // Circumference: 2 * Math.PI * r = 2 * 3.14 * 40 = 251.2
        const circle = document.getElementById('sim-gauge-circle');
        const offset = 251.2 - (251.2 * (demandPercent / 100));
        circle.style.strokeDashoffset = offset;
        document.getElementById('sim-gauge-text').innerText = `${demandPercent}%`;

        // Output tags
        const ratesMap = { 'AI Research Engineer': '+34% YoY', 'Data Scientist': '+28% YoY', 'Product Designer': '+18% YoY', 'Cloud Solutions Architect': '+25% YoY', 'Cybersecurity Analyst': '+30% YoY', 'Fullstack Web Developer': '+15% YoY' };
        document.getElementById('sim-growth-rate').innerText = ratesMap[career] || '+20% YoY';

        // Update flowcharts active highlights
        const stepsElements = document.querySelectorAll('#sim-career-flowchart .flowchart-step');
        stepsElements.forEach(s => s.classList.remove('active'));

        let activeStepsCount = 2; // Default baseline student + learn
        if (exp > 0 && exp < 2) activeStepsCount = 4; // internship
        if (exp >= 2 && exp < 6) activeStepsCount = 5; // junior
        if (exp >= 6 && exp < 10) activeStepsCount = 6; // senior
        if (exp >= 10) activeStepsCount = 7; // expert

        for(let i = 0; i < activeStepsCount; i++) {
            stepsElements[i]?.classList.add('active');
        }

        showToast(`📊 Recalibrated simulation configurations!`);
        addXP(30, "Simulated career path configurations");
    });
}

// 4. LEARNING HUB FILTERS & CAROUSEL LAYOUTS
function setupLearningHub() {
    const searchInput = document.getElementById('learning-search');
    const filterRow = document.getElementById('learning-category-filters');
    
    // Initial builds
    renderCourses('all');

    filterRow.addEventListener('click', (e) => {
        if (!e.target.classList.contains('filter-chip')) return;
        
        filterRow.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        e.target.classList.add('active');
        
        const cat = e.target.getAttribute('data-category');
        renderCourses(cat, searchInput.value.trim());
    });

    searchInput.addEventListener('input', () => {
        const activeCat = filterRow.querySelector('.filter-chip.active').getAttribute('data-category');
        renderCourses(activeCat, searchInput.value.trim());
    });
}

function renderCourses(category, query = "") {
    const grid = document.getElementById('courses-grid');
    const recRow = document.getElementById('recommended-courses-carousel');
    
    grid.innerHTML = '';
    recRow.innerHTML = '';

    const lowercaseQuery = query.toLowerCase();

    // Filter courses matching conditions
    const filtered = DATABASE.courses.filter(c => {
        const matchesCategory = category === 'all' || c.category === category;
        const matchesSearch = c.title.toLowerCase().includes(lowercaseQuery);
        return matchesCategory && matchesSearch;
    });

    filtered.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card glass-card';
        card.innerHTML = `
            <div class="course-banner" style="background-image: url('${course.banner}')">
                <span class="course-xp-badge">+${course.xp} XP</span>
                <span class="course-category-badge">${course.category}</span>
            </div>
            <h4>${course.title}</h4>
            <div class="course-progress-row">
                <div class="xp-bar-container flex-1">
                    <div class="xp-bar-fill" style="width: ${course.progress}%"></div>
                </div>
                <span>${course.progress}%</span>
            </div>
            <div class="course-meta-row">
                <div class="course-meta-item"><i data-lucide="clock"></i><span>${course.duration}</span></div>
                <div class="course-meta-item"><i data-lucide="layers"></i><span>${course.difficulty}</span></div>
            </div>
        `;

        // Click to learn updates progress increments
        card.addEventListener('click', () => {
            if (course.progress < 100) {
                course.progress = Math.min(100, course.progress + 15);
                addXP(40, `Continued ${course.title}`);
                renderCourses(category, query); // Refresh loop
            } else {
                showToast(`🎓 Already Completed: ${course.title}`);
            }
        });

        // Insert into carousel recommendations if progress is active and not fully finished
        if (course.progress > 0 && course.progress < 100) {
            recRow.appendChild(card.cloneNode(true));
        }
        
        grid.appendChild(card);
    });

    // Populate recommendation section blank message helper
    if (recRow.children.length === 0) {
        recRow.innerHTML = '<p class="text-muted p-20">You have completed all in-progress courses. Start a new library asset below!</p>';
    }

    lucide.createIcons();
}

// 5. PROJECTS - SUBMISSIONS & EVALUATION ENGINE
function setupProjects() {
    const listGrid = document.getElementById('challenges-list-grid');
    const selectBox = document.getElementById('eval-project-select');
    const submitForm = document.getElementById('project-submit-form');
    
    renderChallenges('all');

    // Category button filters
    document.getElementById('btn-challenge-all').addEventListener('click', (e) => {
        toggleChallengeTab(e.target);
        renderChallenges('all');
    });
    document.getElementById('btn-challenge-pending').addEventListener('click', (e) => {
        toggleChallengeTab(e.target);
        renderChallenges('pending');
    });
    document.getElementById('btn-challenge-completed').addEventListener('click', (e) => {
        toggleChallengeTab(e.target);
        renderChallenges('completed');
    });

    function toggleChallengeTab(activeBtn) {
        activeBtn.parentElement.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    // Submit Action listener
    submitForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const projName = document.getElementById('eval-project-select').value;
        const repo = document.getElementById('eval-repo-url').value;
        
        // Show console loading outputs
        const consoleBox = document.getElementById('eval-output-box');
        const consoleContent = document.getElementById('eval-output-content');
        
        consoleBox.style.display = 'block';
        consoleContent.innerHTML = "Initializing PathAI project compilation engine...\n";
        
        let steps = [
            `> Cloning codebase repository from ${repo}`,
            `> Resolving package dependencies manifests... Done.`,
            `> Initiating static syntax validation structure tests...`,
            `> WARNING: Found 2 outdated packages, auto-resolving versions...`,
            `> Launching automated unit tests: 14/14 test cases passed successfully.`,
            `> Executing security compliance container check: Vulnerability assessment clean.`,
            `> SUCCESS: Compiled bundle validated. Matching credentials validated.`
        ];

        let index = 0;
        function printConsoleLine() {
            if (index < steps.length) {
                consoleContent.innerHTML += steps[index] + "\n";
                consoleBox.scrollTop = consoleBox.scrollHeight;
                index++;
                setTimeout(printConsoleLine, 600);
            } else {
                // Completed processing: update state values
                const challengeItem = DATABASE.challenges.find(c => c.title === projName);
                if (challengeItem && challengeItem.status !== 'completed') {
                    challengeItem.status = 'completed';
                    addXP(challengeItem.xp, `Completed challenge: ${projName}`);
                    renderChallenges('all');
                } else {
                    addXP(100, `Resubmitted: ${projName}`);
                }
                showToast(`🚀 Project "${projName}" certified! Check settings portfolio.`);
            }
        }

        setTimeout(printConsoleLine, 400);
    });
}

function renderChallenges(filter) {
    const listGrid = document.getElementById('challenges-list-grid');
    listGrid.innerHTML = '';

    const filtered = DATABASE.challenges.filter(c => {
        if (filter === 'all') return true;
        return c.status === filter;
    });

    filtered.forEach(chal => {
        const card = document.createElement('div');
        card.className = 'challenge-card glass-card';
        
        let diffClass = chal.difficulty.toLowerCase();
        
        card.innerHTML = `
            <div class="challenge-badge-row">
                <span class="challenge-difficulty ${diffClass}">${chal.difficulty}</span>
                <span class="gold-text">+${chal.xp} XP</span>
            </div>
            <h4>${chal.title}</h4>
            <p class="challenge-desc">${chal.desc}</p>
            <div class="challenge-stats">
                <span><i data-lucide="clock"></i> ${chal.deadline}</span>
                <span>Status: <strong class="${chal.status === 'completed' ? 'text-green' : 'text-gold'}">${chal.status.toUpperCase()}</strong></span>
            </div>
            <button class="btn btn-secondary challenge-status-btn">
                ${chal.status === 'completed' ? 'Resubmit Revision' : 'Initialize Workspace'}
            </button>
        `;

        // Click to load project target directly in console form
        card.querySelector('.challenge-status-btn').addEventListener('click', () => {
            document.getElementById('eval-project-select').value = chal.title;
            document.getElementById('eval-repo-url').focus();
            showToast(`📂 Loaded "${chal.title}" target in review console.`);
        });

        listGrid.appendChild(card);
    });

    lucide.createIcons();
}

// 6. CERTIFICATIONS - PORTFOLIO VIEW & DIGITAL CREDENTIAL PREVIEWS
function setupCertifications() {
    const grid = document.getElementById('cert-grid');
    
    // Mock cert database items
    const certificates = [
        { id: 1, title: "Python Data Engineering Core", level: "Intermediate", skills: ["Python", "SQL Querying", "ETL Pipelines"], date: "June 2, 2026", hash: "PX-9843-DA", completed: true },
        { id: 2, title: "Figma UX Design Architect", level: "Advanced", skills: ["Design Systems", "Prototypes", "User Testing"], date: "May 18, 2026", hash: "PX-1290-UI", completed: true },
        { id: 3, title: "Prompt Engineering Foundation", level: "Beginner", skills: ["LLM Tokens", "System Instruction", "Few-shot"], date: "April 29, 2026", hash: "PX-5034-AI", completed: true },
        { id: 4, title: "Machine Learning Modeling Specialization", level: "Advanced", skills: ["Supervised ML", "Model Evaluation"], date: "In Progress", hash: "PX-PENDING", completed: false }
    ];

    grid.innerHTML = '';
    certificates.forEach(c => {
        const card = document.createElement('div');
        card.className = 'cert-card glass-card';
        
        let tags = '';
        c.skills.forEach(s => tags += `<span class="badge badge-accent">${s}</span>`);

        card.innerHTML = `
            <div class="cert-card-badge-row">
                <span class="badge badge-xp">${c.level}</span>
                <span class="cert-card-date">${c.date}</span>
            </div>
            <h4>${c.title}</h4>
            <div class="cert-card-skills">${tags}</div>
            <button class="btn btn-secondary btn-sm mt-10 cert-view-btn" ${!c.completed ? 'disabled' : ''}>
                <i data-lucide="award"></i>
                <span>${c.completed ? 'Inspect Credential' : 'Course Locked (85%)'}</span>
            </button>
        `;

        if (c.completed) {
            card.querySelector('.cert-view-btn').addEventListener('click', () => {
                openCertificateModal(c);
            });
        }

        grid.appendChild(card);
    });

    lucide.createIcons();
}

// Certificate viewer modal overlays
const certModal = document.getElementById('cert-modal-overlay');
const closeCertBtn = document.getElementById('btn-close-cert-modal');

closeCertBtn.addEventListener('click', () => certModal.style.display = 'none');
certModal.addEventListener('click', (e) => {
    if (e.target === certModal) certModal.style.display = 'none';
});

function openCertificateModal(cert) {
    document.getElementById('cert-modal-recipient').innerText = STATE.user.name;
    document.getElementById('cert-modal-title').innerText = cert.title;
    document.getElementById('cert-modal-date').innerText = cert.date;
    
    // Hash keying signature
    const sigLine = document.querySelector('.cert-auth-signature .val');
    sigLine.innerText = `Credentials Code: ${cert.hash}`;

    certModal.style.display = 'flex';
}

document.getElementById('btn-print-cert').addEventListener('click', () => {
    showToast("⬇️ Simulating cryptographic digital credential PDF download...");
});
document.getElementById('btn-share-cert').addEventListener('click', () => {
    showToast("🔗 Share link copied to clipboard: pathai.io/credentials/PX-9843-DA");
});

// 7. OPPORTUNITIES - MATCHING LIST VIEWS
function setupOpportunities() {
    const oppsFilters = document.getElementById('opps-category-filters');
    const searchInput = document.getElementById('opps-search');

    renderOpportunities('all');

    oppsFilters.addEventListener('click', (e) => {
        if (!e.target.classList.contains('filter-chip')) return;
        oppsFilters.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        e.target.classList.add('active');

        const activeType = e.target.getAttribute('data-type');
        renderOpportunities(activeType, searchInput.value.trim());
    });

    searchInput.addEventListener('input', () => {
        const activeType = oppsFilters.querySelector('.filter-chip.active').getAttribute('data-type');
        renderOpportunities(activeType, searchInput.value.trim());
    });
}

function renderOpportunities(type, query = "") {
    const grid = document.getElementById('opportunities-grid');
    grid.innerHTML = '';

    const lowerQuery = query.toLowerCase();

    const filtered = DATABASE.opportunities.filter(o => {
        const matchesType = type === 'all' || o.type === type;
        const matchesSearch = o.title.toLowerCase().includes(lowerQuery) || o.org.toLowerCase().includes(lowerQuery);
        return matchesType && matchesSearch;
    });

    filtered.forEach(o => {
        const card = document.createElement('div');
        card.className = 'opportunity-card glass-card';
        card.innerHTML = `
            <div>
                <div class="challenge-badge-row">
                    <span class="badge badge-accent">${o.type}</span>
                    <span class="match-score-badge">${o.score}% Match</span>
                </div>
                <h4>${o.title}</h4>
                <div class="opp-org">${o.org}</div>
                <p class="opp-requirements">${o.req}</p>
            </div>
            <div class="opp-footer">
                <div class="opp-meta">
                    <span>Location: <strong>${o.location}</strong></span>
                    <span>Deadline: Immediate</span>
                </div>
                <button class="btn btn-primary btn-sm opp-apply-btn">${o.link}</button>
            </div>
        `;

        card.querySelector('.opp-apply-btn').addEventListener('click', () => {
            showToast(`💼 Forwarded PathAI transcript to recruiters at ${o.org}!`);
        });

        grid.appendChild(card);
    });

    lucide.createIcons();
}

// 8. COMMUNITY DISCUSSION FEED & Global Leaderboard
function setupCommunity() {
    const feed = document.getElementById('posts-feed');
    const textInput = document.getElementById('post-textarea');
    const submitBtn = document.getElementById('btn-post-submit');

    // Populate initial discussion
    renderPosts();
    renderLeaderboard('xp');

    submitBtn.addEventListener('click', () => {
        const text = textInput.value.trim();
        if (!text) return;

        const newPost = {
            author: STATE.user.name,
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
            role: `${STATE.user.goal} candidate`,
            content: text,
            time: "Just now",
            likes: 0,
            comments: 0
        };

        DATABASE.posts.unshift(newPost);
        textInput.value = '';
        renderPosts();
        
        addXP(20, "Posted in Community Study Hub");
        showToast("📢 Published post to discussion feed.");
    });

    // Leaderboard toggle tabs
    document.getElementById('leader-tab-xp').addEventListener('click', (e) => {
        toggleLeaderTab(e.target);
        renderLeaderboard('xp');
    });
    document.getElementById('leader-tab-builders').addEventListener('click', (e) => {
        toggleLeaderTab(e.target);
        renderLeaderboard('builders');
    });

    function toggleLeaderTab(activeTab) {
        activeTab.parentElement.querySelectorAll('.leaderboard-tab').forEach(t => t.classList.remove('active'));
        activeTab.classList.add('active');
    }
}

function renderPosts() {
    const feed = document.getElementById('posts-feed');
    feed.innerHTML = '';

    DATABASE.posts.forEach((post, idx) => {
        const card = document.createElement('div');
        card.className = 'post-card glass-card';
        card.innerHTML = `
            <div class="post-header">
                <img src="${post.avatar}" alt="${post.author}" class="post-avatar">
                <div class="post-author-meta">
                    <h5>${post.author}</h5>
                    <span>${post.role} • ${post.time}</span>
                </div>
            </div>
            <div class="post-body">
                <p>${post.content}</p>
            </div>
            <div class="post-footer">
                <button class="post-action-btn like-btn" data-index="${idx}">
                    <i data-lucide="heart"></i> 
                    <span>${post.likes} Likes</span>
                </button>
                <button class="post-action-btn">
                    <i data-lucide="message-circle"></i> 
                    <span>${post.comments} Comments</span>
                </button>
            </div>
        `;

        // Like button interaction
        card.querySelector('.like-btn').addEventListener('click', (e) => {
            post.likes += 1;
            renderPosts();
        });

        feed.appendChild(card);
    });

    lucide.createIcons();
}

function renderLeaderboard(type) {
    const list = document.getElementById('leaderboard-list');
    list.innerHTML = '';

    const data = DATABASE.leaderboards[type];
    data.forEach(item => {
        const li = document.createElement('li');
        li.className = 'leaderboard-item';
        li.innerHTML = `
            <span class="leaderboard-rank">#${item.rank}</span>
            <img src="${item.avatar}" alt="${item.name}" class="leaderboard-avatar">
            <div class="leaderboard-info">
                <h5>${item.name}</h5>
                <span>Level ${item.level} Builder</span>
            </div>
            <span class="leaderboard-score">${item.score}</span>
        `;
        list.appendChild(li);
    });
}

// 9. SETTINGS - PROFILE CONFIGURATION & Accents
function setupSettings() {
    const form = document.getElementById('settings-profile-form');
    const newTagInput = document.getElementById('settings-new-tag-input');
    const tagsList = document.getElementById('settings-tags-list');

    // Render original tags
    renderSkillsTags();

    // Skill Tag adding handler
    newTagInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const val = newTagInput.value.trim();
            if (val && !STATE.user.skills.includes(val)) {
                STATE.user.skills.push(val);
                newTagInput.value = '';
                renderSkillsTags();
            }
        }
    });

    function renderSkillsTags() {
        tagsList.innerHTML = '';
        STATE.user.skills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.innerHTML = `${skill}<button class="remove-tag-btn" type="button" data-tag="${skill}">&times;</button>`;
            
            span.querySelector('.remove-tag-btn').addEventListener('click', () => {
                STATE.user.skills = STATE.user.skills.filter(s => s !== skill);
                renderSkillsTags();
            });

            tagsList.appendChild(span);
        });
    }

    // Save profile configurations
    document.getElementById('btn-save-profile').addEventListener('click', () => {
        const fullname = document.getElementById('set-fullname').value.trim();
        const goal = document.getElementById('set-primary-goal').value.trim();
        const edu = document.getElementById('set-education').value;

        if (fullname && goal) {
            STATE.user.name = fullname;
            STATE.user.goal = goal;
            STATE.user.education = edu;

            // Sync sidebar details
            document.querySelector('.profile-name').innerText = fullname;
            
            showToast("⚙️ Interface profiles settings synchronized!");
            addXP(20, "Updated settings configuration matrix");
        }
    });
}
