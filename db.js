// Firebase Database Helper
// Connect to Firebase Realtime Database for saving user data

var FirebaseDB = {
    db: null,
    userId: null,
    isReady: false,

    // Firebase config - same project as main app
    firebaseConfig: {
        apiKey: "AIzaSyCq8DEvcfBbl36raxIT05FMhK-M7yuwK_w",
        authDomain: "women-app-6b90b.firebaseapp.com",
        databaseURL: "https://women-app-6b90b-default-rtdb.firebaseio.com",
        projectId: "women-app-6b90b",
        storageBucket: "women-app-6b90b.appspot.com",
        messagingSenderId: "1000389121197",
        appId: "1:1000389121197:web:dadff528f0eb16e1ede224"
    },

    // Initialize Firebase
    init: function() {
        if (typeof firebase === 'undefined') {
            console.error('Firebase SDK not loaded!');
            return false;
        }

        try {
            // Only init once
            if (!firebase.apps || firebase.apps.length === 0) {
                firebase.initializeApp(this.firebaseConfig);
            }

            this.db = firebase.database();

            // Get or create user ID
            var uid = localStorage.getItem('wsafety_uid');
            if (!uid) {
                uid = 'user_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 6);
                localStorage.setItem('wsafety_uid', uid);
            }
            this.userId = uid;
            this.isReady = true;

            console.log('Firebase connected! User:', this.userId);
            return true;
        } catch (error) {
            console.error('Firebase init failed:', error);
            return false;
        }
    },

    // Save data to Firebase
    saveData: function(path, data) {
        if (!this.isReady) {
            console.warn('Firebase not ready');
            return Promise.resolve(false);
        }
        return this.db.ref('users/' + this.userId + '/' + path).set(data)
            .then(function() {
                console.log('Saved to DB:', path);
                return true;
            })
            .catch(function(err) {
                console.error('Save failed:', err);
                return false;
            });
    },

    // Get data from Firebase
    getData: function(path) {
        if (!this.isReady) {
            console.warn('Firebase not ready');
            return Promise.resolve(null);
        }
        return this.db.ref('users/' + this.userId + '/' + path).once('value')
            .then(function(snapshot) {
                return snapshot.val();
            })
            .catch(function(err) {
                console.error('Read failed:', err);
                return null;
            });
    },

    // Delete data from Firebase
    deleteData: function(path) {
        if (!this.isReady) return Promise.resolve(false);
        return this.db.ref('users/' + this.userId + '/' + path).remove()
            .then(function() { return true; })
            .catch(function() { return false; });
    }
};

window.FirebaseDB = FirebaseDB;
