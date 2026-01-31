/**
 * Jason Lee Portfolio - Interactive Functionality
 */

// ===================================
// DOM Elements
// ===================================

const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const projectModal = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');

// ===================================
// Project Data
// ===================================

const projectData = {
  'autonomous-robot': {
    title: 'Autonomous Navigation Robot',
    category: 'Robotics',
    image: '',
    description: `A sophisticated self-navigating robot that uses LIDAR sensors and computer vision 
    to map and traverse unknown environments. The robot can create real-time 2D maps, detect obstacles, 
    and plan optimal paths to reach its destination.`,
    features: [
      'Real-time SLAM (Simultaneous Localization and Mapping)',
      'Object detection and avoidance using depth cameras',
      'Path planning with A* algorithm',
      'Remote monitoring via web dashboard',
      'Voice command integration'
    ],
    tags: ['Python', 'ROS', 'Arduino', 'OpenCV', 'LIDAR', 'Raspberry Pi']
  },
  'weather-station': {
    title: 'IoT Weather Station',
    category: 'Electronics',
    image: '',
    description: `A comprehensive weather monitoring system that collects environmental data and 
    displays it on a beautiful web dashboard. Features predictive analytics using machine learning 
    to forecast weather patterns.`,
    features: [
      'Multi-sensor data collection (temperature, humidity, pressure, UV)',
      'Real-time data visualization with interactive charts',
      'Historical data analysis and trends',
      'Weather prediction using ML models',
      'Mobile-responsive dashboard'
    ],
    tags: ['ESP32', 'React', 'Node.js', 'MQTT', 'MongoDB', 'TensorFlow']
  },
  'task-manager': {
    title: 'Smart Task Manager',
    category: 'Software',
    image: '',
    description: `A productivity application that uses artificial intelligence to help users 
    prioritize and schedule their tasks more effectively. Features smart suggestions based on 
    user patterns and deadlines.`,
    features: [
      'AI-powered task prioritization',
      'Smart scheduling with calendar integration',
      'Collaborative features for team projects',
      'Progress tracking and analytics',
      'Cross-platform sync'
    ],
    tags: ['JavaScript', 'React', 'Firebase', 'Machine Learning', 'PWA']
  },
  '3d-printer': {
    title: 'Custom 3D Printer',
    category: 'Mechanical',
    image: '',
    description: `A CoreXY-style 3D printer designed and built from scratch. Features a heated 
    enclosure, direct drive extruder, and runs custom Klipper firmware for enhanced performance 
    and reliability.`,
    features: [
      'CoreXY motion system for high-speed printing',
      'Custom-designed heated enclosure',
      'Direct drive Bondtech extruder',
      'Klipper firmware with custom macros',
      'Remote monitoring and control via web interface'
    ],
    tags: ['CAD', 'Klipper', 'Electronics', 'Fusion 360', 'Python']
  },
  'smart-home': {
    title: 'Smart Home System',
    category: 'Electronics',
    image: '',
    description: `An integrated home automation platform that brings together various smart devices 
    under one unified control system. Features voice control, automated routines, and energy 
    optimization.`,
    features: [
      'Unified control for lights, climate, and security',
      'Voice control with Google Assistant integration',
      'Automated routines based on time and occupancy',
      'Energy monitoring and optimization',
      'Custom dashboards for each room'
    ],
    tags: ['Raspberry Pi', 'Python', 'Home Assistant', 'MQTT', 'Zigbee']
  },
  'game-engine': {
    title: '2D Game Engine',
    category: 'Software',
    image: '',
    description: `A lightweight but powerful 2D game engine built in C++ with OpenGL. 
    Includes a physics engine, particle system, and an intuitive visual level editor 
    for rapid game development.`,
    features: [
      'Custom 2D physics engine with collision detection',
      'Particle system for visual effects',
      'Entity-Component-System architecture',
      'Visual level editor with drag-and-drop',
      'Asset management and hot-reloading'
    ],
    tags: ['C++', 'OpenGL', 'Box2D', 'ImGui', 'JSON']
  }
};

// ===================================
// Navigation
// ===================================

// Scroll effect for navbar
function handleScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  // Update active nav link based on scroll position
  updateActiveNavLink();
}

// Mobile menu toggle
function toggleMobileMenu() {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
}

// Close mobile menu when clicking a link
function closeMobileMenu() {
  menuToggle.classList.remove('active');
  navLinks.classList.remove('active');
  document.body.style.overflow = '';
}

// Update active nav link based on scroll position
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPosition = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
    
    if (navLink && scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
      navLink.classList.add('active');
    }
  });
}

// ===================================
// Project Filtering
// ===================================

function filterProjects(category) {
  projectCards.forEach(card => {
    const cardCategory = card.dataset.category;
    
    if (category === 'all' || cardCategory === category) {
      card.style.display = 'block';
      // Trigger reflow for animation
      void card.offsetWidth;
      card.classList.add('visible');
    } else {
      card.classList.remove('visible');
      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  });
}

function handleFilterClick(e) {
  const btn = e.target;
  const filter = btn.dataset.filter;
  
  // Update active button
  filterButtons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  
  // Filter projects
  filterProjects(filter);
}

// ===================================
// Project Modal
// ===================================

function openModal(projectId) {
  const project = projectData[projectId];
  if (!project) return;
  
  // Populate modal content
  document.getElementById('modalTitle').textContent = project.title;
  document.getElementById('modalCategory').textContent = project.category;
  document.getElementById('modalDescription').textContent = project.description;
  
  // Populate features
  const featuresList = document.getElementById('modalFeatures');
  featuresList.innerHTML = project.features.map(f => `<li>${f}</li>`).join('');
  
  // Populate tags
  const tagsContainer = document.getElementById('modalTags');
  tagsContainer.innerHTML = project.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
  
  // Set image (placeholder gradient for now)
  const modalImage = document.getElementById('modalImage');
  modalImage.style.background = 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)';
  modalImage.style.display = 'block';
  modalImage.src = '';
  
  // Show modal
  projectModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  projectModal.classList.remove('active');
  document.body.style.overflow = '';
}

function handleProjectClick(e) {
  const card = e.target.closest('.project-card');
  if (card) {
    const projectId = card.dataset.project;
    openModal(projectId);
  }
}

// ===================================
// Scroll Animations
// ===================================

function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Observe all animated elements
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  animatedElements.forEach(el => observer.observe(el));
}

// ===================================
// Smooth Scroll
// ===================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
      
      // Close mobile menu if open
      closeMobileMenu();
    });
  });
}

// ===================================
// Event Listeners
// ===================================

function initEventListeners() {
  // Scroll events
  window.addEventListener('scroll', handleScroll);
  
  // Mobile menu
  menuToggle.addEventListener('click', toggleMobileMenu);
  
  // Close mobile menu when clicking nav links
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  
  // Project filtering
  filterButtons.forEach(btn => {
    btn.addEventListener('click', handleFilterClick);
  });
  
  // Project modal
  projectCards.forEach(card => {
    card.addEventListener('click', handleProjectClick);
  });
  
  modalBackdrop.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);
  
  // Close modal with escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
      closeModal();
    }
  });
}

// ===================================
// Initialize
// ===================================

function init() {
  initEventListeners();
  initSmoothScroll();
  initScrollAnimations();
  
  // Initial scroll check
  handleScroll();
  
  // Set initial filter to show all projects as visible
  projectCards.forEach(card => {
    card.classList.add('visible');
  });
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
