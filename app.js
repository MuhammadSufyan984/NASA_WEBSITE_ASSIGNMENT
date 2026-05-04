// sec 1 (navbar)

// Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('mobileSidebar');
    const overlay = document.getElementById('overlay');
    const hamburger = document.getElementById('hamburger');

    // Close search if it's open
    document.getElementById('mobileSearchOverlay').style.display = "none";

    sidebar.classList.toggle('open');
    overlay.classList.toggle('visible');
    hamburger.innerHTML = sidebar.classList.contains('open') ? "✕" : "☰";
}

// NEW: Mobile Search Toggle
function toggleMobileSearch() {
    const searchBar = document.getElementById('mobileSearchOverlay');
    const overlay = document.getElementById('overlay');

    // Close sidebar if it's open
    document.getElementById('mobileSidebar').classList.remove('open');
    document.getElementById('hamburger').innerHTML = "☰";

    const isShowing = searchBar.style.display === "block";
    searchBar.style.display = isShowing ? "none" : "block";
    overlay.classList.toggle('visible', !isShowing);

    if (!isShowing) document.getElementById('mobileSearchInput').focus();
}

// Helper to close everything
function closeAllMobileMenus() {
    document.getElementById('mobileSidebar').classList.remove('open');
    document.getElementById('mobileSearchOverlay').style.display = "none";
    document.getElementById('overlay').classList.remove('visible');
    document.getElementById('hamburger').innerHTML = "☰";
}

// Mobile Dropdown Function
function toggleMobileDropdown(id) {
    const dropdown = document.getElementById(id);
    dropdown.classList.toggle('active');
}

// Desktop Dropdown Function
function toggleDropdown(id) {
    const dropdown = document.getElementById(id);
    const isActive = dropdown.classList.contains('active');
    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
    if (!isActive) dropdown.classList.add('active');
}

// Close desktop dropdowns on outside click
window.onclick = function (event) {
    if (!event.target.closest('.dropdown') && !event.target.closest('.mobile-btn') && !event.target.closest('.mobile-sidebar') && !event.target.closest('#mobileSearchOverlay')) {
        document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
    }
}

// Handle browser resizing
window.addEventListener('resize', () => {
    if (window.innerWidth > 1100) {
        closeAllMobileMenus();
    }
});


// section 2
function updateLiveTime() {
    const dateElement = document.getElementById('current-date');
    const now = new Date();

    // Formatting options for: Day, Month Date, Hour:Minute
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const timeOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short'
    };

    const dateStr = now.toLocaleDateString('en-US', options);
    const timeStr = now.toLocaleTimeString('en-US', timeOptions);

    // Get UTC version for the bracketed section
    const utcTime = now.getUTCHours().toString().padStart(2, '0') +
        now.getUTCMinutes().toString().padStart(2, '0');

    dateElement.innerText = `LIVE ${dateStr}, ${timeStr} (${utcTime} UTC)`;
}

// Run immediately and update every minute
updateLiveTime();
setInterval(updateLiveTime, 60000);


// sec 3 //

const playPauseBtn = document.getElementById('playPauseBtn');
let isPaused = false;

playPauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    
    if (isPaused) {
        // Change to Play icon
        playPauseBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M8 5v14l11-7z"/>
            </svg>`;
    } else {
        // Change to Pause icon
        playPauseBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>`;
    }
});


//       sec 4     //

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card, .list-item');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3, h4').innerText;
            console.log(`Navigating to: ${title}`);
            // You can add window.location.href = '#' here
        });

        // Interactive "lift" effect
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.3s ease';
            if (!card.classList.contains('card')) {
                 card.style.transform = 'translateY(-5px)';
            }
        });

        card.addEventListener('mouseleave', () => {
             card.style.transform = 'translateY(0)';
        });
    });
});

//  sep 9 //

document.getElementById('signupBtn').addEventListener('click', function() {
  // Simple interaction feedback
  alert('Redirecting to NASA newsletter subscription...');
  
  // Example: window.location.href = 'https://www.nasa.gov/subscribe';
});

//  footer //

// Example: Adding a smooth hover effect or tracking 
document.querySelectorAll('.footer-col a').forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.style.transition = "all 0.2s ease-in-out";
    });
});

// Logic to handle "Live" badge pulsing
const liveBadge = document.querySelector('.live-badge');
if (liveBadge) {
    setInterval(() => {
        liveBadge.style.opacity = liveBadge.style.opacity === '0.5' ? '1' : '0.5';
    }, 1000);
}