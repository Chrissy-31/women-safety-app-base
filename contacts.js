// Emergency Contacts Module - DB Connected Feature #2
// Saves and loads emergency contacts from Firebase

var Contacts = {
    contactsList: [],

    init: function() {
        console.log('Contacts module loaded');

        // Load from local storage first
        this.contactsList = Utils.storage.get('contacts', []);
        this.renderContacts();

        // Setup event listeners
        this.setupEvents();

        // Load from Firebase
        this.loadFromDB();
    },

    // Load contacts from Firebase database
    loadFromDB: function() {
        if (!window.FirebaseDB || !FirebaseDB.isReady) return;

        FirebaseDB.getData('contacts').then(function(data) {
            if (data) {
                // Convert from object to array if needed
                var list;
                if (Array.isArray(data)) {
                    list = data.filter(function(c) { return c !== null; });
                } else {
                    list = Object.values(data);
                }

                if (list.length > 0) {
                    console.log('Contacts loaded from database:', list.length);
                    Contacts.contactsList = list;
                    Utils.storage.set('contacts', list);
                    Contacts.renderContacts();
                }
            }
        });
    },

    // Save all contacts to Firebase
    saveToDB: function() {
        if (!window.FirebaseDB || !FirebaseDB.isReady) return;

        // Store as object with contact IDs as keys
        var contactsObj = {};
        this.contactsList.forEach(function(contact) {
            contactsObj[contact.id] = contact;
        });

        FirebaseDB.saveData('contacts', contactsObj).then(function() {
            console.log('Contacts synced to database');
        });
    },

    // Setup button events
    setupEvents: function() {
        var addBtn = document.getElementById('add-contact-btn');
        if (addBtn) {
            addBtn.addEventListener('click', function() {
                Contacts.openAddForm();
            });
        }

        var addFirstBtn = document.getElementById('add-first-contact');
        if (addFirstBtn) {
            addFirstBtn.addEventListener('click', function() {
                Contacts.openAddForm();
            });
        }

        // Modal close button
        var closeBtn = document.getElementById('contact-modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                Contacts.closeModal();
            });
        }

        var cancelBtn = document.getElementById('contact-cancel');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', function() {
                Contacts.closeModal();
            });
        }

        // Form submit
        var form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                Contacts.saveContact();
            });
        }
    },

    // Open add contact modal
    openAddForm: function(editContact) {
        var modal = document.getElementById('contact-modal');
        var title = document.getElementById('contact-modal-title');
        var form = document.getElementById('contact-form');

        form.reset();
        document.getElementById('contact-id').value = '';

        if (editContact) {
            title.textContent = 'Edit Contact';
            document.getElementById('contact-id').value = editContact.id;
            document.getElementById('contact-name').value = editContact.name;
            document.getElementById('contact-phone').value = editContact.phone;
            document.getElementById('contact-relation').value = editContact.relation;
        } else {
            title.textContent = 'Add Emergency Contact';
        }

        modal.classList.add('active');
    },

    // Close modal
    closeModal: function() {
        var modal = document.getElementById('contact-modal');
        if (modal) modal.classList.remove('active');
    },

    // Save a contact
    saveContact: function() {
        var id = document.getElementById('contact-id').value;
        var name = document.getElementById('contact-name').value.trim();
        var phone = document.getElementById('contact-phone').value.trim();
        var relation = document.getElementById('contact-relation').value;

        if (!name || !phone) {
            Utils.showAlert('Please fill in name and phone number');
            return;
        }

        if (id) {
            // Editing existing contact
            for (var i = 0; i < this.contactsList.length; i++) {
                if (this.contactsList[i].id === id) {
                    this.contactsList[i].name = name;
                    this.contactsList[i].phone = phone;
                    this.contactsList[i].relation = relation;
                    break;
                }
            }
            Utils.showAlert('Contact updated!');
        } else {
            // Adding new contact
            var newContact = {
                id: Utils.generateId(),
                name: name,
                phone: phone,
                relation: relation,
                createdAt: Date.now()
            };
            this.contactsList.push(newContact);
            Utils.showAlert('Contact added!');
        }

        // Save locally
        Utils.storage.set('contacts', this.contactsList);
        this.renderContacts();
        this.closeModal();

        // Save to Firebase
        this.saveToDB();
    },

    // Delete a contact
    deleteContact: function(id) {
        if (!confirm('Delete this contact?')) return;

        this.contactsList = this.contactsList.filter(function(c) {
            return c.id !== id;
        });

        Utils.storage.set('contacts', this.contactsList);
        this.renderContacts();
        Utils.showAlert('Contact deleted');

        // Sync to Firebase
        this.saveToDB();
    },

    // Render contacts list in the UI
    renderContacts: function() {
        var listEl = document.getElementById('contacts-list');
        var emptyEl = document.getElementById('no-contacts');
        var countEl = document.getElementById('contacts-count');

        if (countEl) {
            countEl.textContent = this.contactsList.length + ' Saved';
        }

        if (this.contactsList.length === 0) {
            if (listEl) listEl.innerHTML = '';
            if (emptyEl) emptyEl.style.display = 'block';
            return;
        }

        if (emptyEl) emptyEl.style.display = 'none';

        if (listEl) {
            var html = '';
            for (var i = 0; i < this.contactsList.length; i++) {
                var c = this.contactsList[i];
                html += '<div class="contact-item">';
                html += '  <div class="contact-avatar">' + Utils.getInitials(c.name) + '</div>';
                html += '  <div class="contact-info">';
                html += '    <span class="contact-name">' + c.name + '</span>';
                html += '    <span class="contact-phone">' + c.phone + ' · ' + c.relation + '</span>';
                html += '  </div>';
                html += '  <div class="contact-actions">';
                html += '    <a href="tel:' + c.phone + '" class="action-btn call-btn">📞</a>';
                html += '    <button class="action-btn edit-btn" onclick="Contacts.openAddForm(Contacts.getById(\'' + c.id + '\'))">✏️</button>';
                html += '    <button class="action-btn delete-btn" onclick="Contacts.deleteContact(\'' + c.id + '\')">🗑️</button>';
                html += '  </div>';
                html += '</div>';
            }
            listEl.innerHTML = html;
        }
    },

    // Get contact by ID
    getById: function(id) {
        for (var i = 0; i < this.contactsList.length; i++) {
            if (this.contactsList[i].id === id) return this.contactsList[i];
        }
        return null;
    },

    // Get all contacts
    getAll: function() {
        return this.contactsList;
    }
};

window.Contacts = Contacts;
