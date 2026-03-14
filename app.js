// Main App - Women Safety Application
// Handles page navigation and initialization

var App = {
    currentPage: 'home',

    // Initialize the application
    init: function() {
        console.log('Women Safety App starting...');

        // Setup navigation
        this.setupNavigation();

        // Initialize modules
        if (window.Profile) Profile.init();
        if (window.Contacts) Contacts.init();
        if (window.SOS) SOS.init();

        // Load safety tips
        this.loadTips();

        console.log('App initialized');
    },

    // Setup page navigation
    setupNavigation: function() {
        // Bottom nav buttons
        var navItems = document.querySelectorAll('.nav-item');
        for (var i = 0; i < navItems.length; i++) {
            navItems[i].addEventListener('click', function() {
                var page = this.getAttribute('data-page');
                App.goToPage(page);
            });
        }

        // Feature cards on home page
        var featureCards = document.querySelectorAll('.feature-card');
        for (var i = 0; i < featureCards.length; i++) {
            featureCards[i].addEventListener('click', function() {
                var page = this.getAttribute('data-page');
                if (page) App.goToPage(page);
            });
        }

        // Back buttons
        var backBtns = document.querySelectorAll('.back-btn');
        for (var i = 0; i < backBtns.length; i++) {
            backBtns[i].addEventListener('click', function() {
                App.goToPage('home');
            });
        }

        // Profile button in header
        var profileBtn = document.getElementById('profile-btn');
        if (profileBtn) {
            profileBtn.addEventListener('click', function() {
                App.goToPage('profile');
            });
        }
    },

    // Navigate to a page
    goToPage: function(pageName) {
        // Hide all pages
        var pages = document.querySelectorAll('.page');
        for (var i = 0; i < pages.length; i++) {
            pages[i].classList.remove('active');
        }

        // Show the target page
        var target = document.getElementById('page-' + pageName);
        if (target) {
            target.classList.add('active');
            this.currentPage = pageName;
        }

        // Update bottom nav highlight
        var navItems = document.querySelectorAll('.nav-item');
        for (var i = 0; i < navItems.length; i++) {
            if (navItems[i].getAttribute('data-page') === pageName) {
                navItems[i].classList.add('active');
            } else {
                navItems[i].classList.remove('active');
            }
        }
    },

    // Load safety tips on home page
    loadTips: function() {
        var tipText = document.getElementById('daily-tip');
        if (tipText && Utils.safetyTips.length > 0) {
            var randomIndex = Math.floor(Math.random() * Utils.safetyTips.length);
            tipText.textContent = Utils.safetyTips[randomIndex].text;
        }

        // Render all tips on tips page
        var tipsList = document.getElementById('tips-list');
        if (tipsList) {
            var html = '';
            for (var i = 0; i < Utils.safetyTips.length; i++) {
                var tip = Utils.safetyTips[i];
                html += '<div class="tip-card">';
                html += '  <div class="tip-icon">' + tip.icon + '</div>';
                html += '  <h3>' + tip.title + '</h3>';
                html += '  <p>' + tip.text + '</p>';
                html += '</div>';
            }
            tipsList.innerHTML = html;
        }
    }
};

// Start the app when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Firebase first
    if (window.FirebaseDB) {
        FirebaseDB.init();
    }

    // Then start the app
    App.init();
});

window.App = App;
