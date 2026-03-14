// Utility functions for the app

var Utils = {
    // Generate a unique ID
    generateId: function() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Get initials from a name
    getInitials: function(name) {
        if (!name) return 'U';
        var parts = name.split(' ');
        var initials = '';
        for (var i = 0; i < parts.length && i < 2; i++) {
            initials += parts[i][0];
        }
        return initials.toUpperCase();
    },

    // Show a toast notification
    showAlert: function(message) {
        var alertEl = document.getElementById('alert-notification');
        var msgEl = document.getElementById('alert-message');
        if (alertEl && msgEl) {
            msgEl.textContent = message;
            alertEl.classList.add('active');
            setTimeout(function() {
                alertEl.classList.remove('active');
            }, 3000);
        }
    },

    // Vibrate the phone
    vibrate: function(pattern) {
        if ('vibrate' in navigator) {
            navigator.vibrate(pattern || [200]);
        }
    },

    // LocalStorage helpers
    storage: {
        get: function(key, defaultVal) {
            try {
                var item = localStorage.getItem('wsafety_' + key);
                return item ? JSON.parse(item) : (defaultVal || null);
            } catch (e) {
                return defaultVal || null;
            }
        },
        set: function(key, value) {
            try {
                localStorage.setItem('wsafety_' + key, JSON.stringify(value));
            } catch (e) {
                console.error('Storage error:', e);
            }
        }
    },

    // Safety tips
    safetyTips: [
        { icon: '📍', title: 'Share Your Location', text: 'Always share your live location with a trusted contact when traveling alone.' },
        { icon: '🚶‍♀️', title: 'Stay Alert', text: 'Be aware of your surroundings. Avoid using headphones in isolated areas.' },
        { icon: '📱', title: 'Keep Phone Charged', text: 'Always keep your phone charged. Carry a portable charger for emergencies.' },
        { icon: '🔐', title: 'Trust Your Instincts', text: 'If something feels wrong, trust your gut and remove yourself from the situation.' },
        { icon: '👥', title: 'Travel in Groups', text: 'Whenever possible, travel with friends or in well-lit areas.' }
    ]
};

window.Utils = Utils;
