document.addEventListener('DOMContentLoaded', () => {
  const DB_KEY = 'pulse-events';

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.querySelector('.main-nav');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });
  }

  // --- Dynamic Copyright ---
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // --- Homepage Stats Elements ---
  const statCountEl = document.getElementById('statCount');
  const statHostsEl = document.getElementById('statHosts');
  const statCitiesEl = document.getElementById('statCities');

  // --- Get Events from Local Storage or Initialize Sample ---
  const getEvents = () => {
    try {
      const data = localStorage.getItem(DB_KEY);
      if (!data) {
        const sampleEvents = [
          { id: 1, name: 'Tech Conference 2024', date: '2024-10-15', city: 'San Francisco', host: 'TechCorp' },
          { id: 2, name: 'Indie Music Fest', date: '2024-11-05', city: 'Austin', host: 'MusicLovers' },
          { id: 3, name: 'Art & Design Fair', date: '2025-01-20', city: 'New York', host: 'Creative Guild' },
          { id: 4, name: 'Local Farmers Market', date: '2024-09-28', city: 'Austin', host: 'Community Farms' },
        ];
        localStorage.setItem(DB_KEY, JSON.stringify(sampleEvents));
        return sampleEvents;
      }
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading events:', error);
      return [];
    }
  };

  // --- Update Homepage Stats ---
  const updateHomepageStats = () => {
    if (!statCountEl || !statHostsEl || !statCitiesEl) return;

    const events = getEvents();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Count upcoming events
    const upcomingEvents = events.filter(event => new Date(event.date) >= today);
    statCountEl.textContent = upcomingEvents.length;

    // Count unique hosts
    const uniqueHosts = new Set(events.map(e => e.host));
    statHostsEl.textContent = uniqueHosts.size;

    // Count unique cities
    const uniqueCities = new Set(events.map(e => e.city));
    statCitiesEl.textContent = uniqueCities.size;
  };

  // --- Initialize Homepage Stats ---
  updateHomepageStats();

  // --- Page-Specific Initialization ---
  if (window.location.pathname.endsWith('events.html')) {
    // Example placeholder for events page initialization
    // loadEvents();
  }
});
