// Profile Module - DB Connected Feature #1
// Saves and loads user profile data from Firebase

var Profile = {
    profileData: null,

    init: function() {
        console.log('Profile module loaded');

        // Load from local storage first
        this.profileData = Utils.storage.get('profile', {
            name: '',
            phone: '',
            email: '',
            bloodType: ''
        });

        // Fill the form with saved data
        this.fillForm();

        // Setup save button
        var saveBtn = document.getElementById('save-profile');
        if (saveBtn) {
            saveBtn.addEventListener('click', function() {
                Profile.saveProfile();
            });
        }

        // Load from Firebase (might overwrite local data)
        this.loadFromDB();
    },

    // Load profile from Firebase database
    loadFromDB: function() {
        if (!window.FirebaseDB || !FirebaseDB.isReady) return;

        FirebaseDB.getData('profile').then(function(data) {
            if (data) {
                console.log('Profile loaded from database');
                Profile.profileData = data;
                Utils.storage.set('profile', data);
                Profile.fillForm();
                Profile.updateHeader();
            }
        });
    },

    // Fill the form inputs with profile data
    fillForm: function() {
        if (!this.profileData) return;

        var nameInput = document.getElementById('profile-name');
        var phoneInput = document.getElementById('profile-phone');
        var emailInput = document.getElementById('profile-email');
        var bloodInput = document.getElementById('profile-blood');

        if (nameInput) nameInput.value = this.profileData.name || '';
        if (phoneInput) phoneInput.value = this.profileData.phone || '';
        if (emailInput) emailInput.value = this.profileData.email || '';
        if (bloodInput) bloodInput.value = this.profileData.bloodType || '';

        this.updateHeader();
    },

    // Save profile to localStorage + Firebase
    saveProfile: function() {
        var name = document.getElementById('profile-name').value.trim();
        var phone = document.getElementById('profile-phone').value.trim();
        var email = document.getElementById('profile-email').value.trim();
        var blood = document.getElementById('profile-blood').value;

        this.profileData = {
            name: name,
            phone: phone,
            email: email,
            bloodType: blood,
            updatedAt: Date.now()
        };

        // Save locally
        Utils.storage.set('profile', this.profileData);
        this.updateHeader();

        // Save to Firebase
        if (window.FirebaseDB && FirebaseDB.isReady) {
            FirebaseDB.saveData('profile', this.profileData).then(function() {
                Utils.showAlert('Profile saved to database!');
            });
        } else {
            Utils.showAlert('Profile saved locally');
        }
    },

    // Update the name shown in the header
    updateHeader: function() {
        var name = this.profileData ? this.profileData.name : '';
        var initials = Utils.getInitials(name);

        var avatarEl = document.getElementById('avatar-initials');
        if (avatarEl) avatarEl.textContent = initials;

        var headerName = document.getElementById('user-display-name');
        if (headerName) headerName.textContent = name || 'User';
    },

    // Get the profile data
    getProfile: function() {
        return this.profileData;
    }
};

window.Profile = Profile;
