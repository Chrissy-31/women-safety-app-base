// SOS Module - Basic Implementation (not connected to DB yet)
// TODO: Connect SOS alerts to database in next phase

var SOS = {
    isActive: false,

    init: function() {
        console.log('SOS module loaded');

        var sosBtn = document.getElementById('sos-btn');
        if (sosBtn) {
            sosBtn.addEventListener('click', function() {
                SOS.triggerSOS();
            });
        }
    },

    // Trigger SOS alert
    triggerSOS: function() {
        if (this.isActive) return;
        this.isActive = true;

        // Vibrate phone
        Utils.vibrate([500, 200, 500, 200, 500]);

        // Show alert
        Utils.showAlert('🚨 SOS Alert Triggered! Notifying contacts...');

        // Get contacts and show who would be notified
        var contacts = window.Contacts ? Contacts.getAll() : [];
        if (contacts.length > 0) {
            console.log('Would notify ' + contacts.length + ' contacts');
            for (var i = 0; i < contacts.length; i++) {
                console.log('Alert -> ' + contacts[i].name + ' (' + contacts[i].phone + ')');
            }
        } else {
            Utils.showAlert('No emergency contacts saved! Add contacts first.');
        }

        // Reset after 3 seconds
        var self = this;
        setTimeout(function() {
            self.isActive = false;
        }, 3000);
    }
};

window.SOS = SOS;
