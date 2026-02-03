// Interactive Logic for Notify Prototype

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sidebar Navigation
    const navItems = document.querySelectorAll('.nav-item');
    const headerTitle = document.querySelector('.header-title h1');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update Header Title based on selection
            const text = item.querySelector('span').textContent;
            headerTitle.textContent = text; // "Dynamic" title change

            // In a real app, this would change the view content
            console.log(`Navigated to view: ${text}`);

            // Optional: Show a quick toast or indicator
            showNotification(`Switched to ${text}`);
        });
    });

    // 2. Button Interactions (Dynamic Alerts/Actions)

    // Search Button
    const searchBtn = document.querySelector('.btn-icon i[data-lucide="search"]').parentElement;
    searchBtn.addEventListener('click', () => {
        const searchTerm = prompt("Enter search term:");
        if (searchTerm) {
            showNotification(`Searching for: "${searchTerm}"...`);
        }
    });

    // Bell/Notifications Button
    const bellBtn = document.querySelector('.btn-icon i[data-lucide="bell"]').parentElement;
    let notificationCount = 0;
    bellBtn.addEventListener('click', () => {
        notificationCount++;
        showNotification(`You have ${notificationCount} new notifications!`);
    });

    // User Profile
    const profileBtn = document.querySelector('.user-profile');
    profileBtn.addEventListener('click', () => {
        const action = confirm("Log out of Notify App?");
        if (action) {
            showNotification("Logging out...");
            setTimeout(() => location.reload(), 1000); // Simulate logout refresh
        }
    });

    // "New Reminder" Button
    const newReminderBtn = document.querySelector('.btn-primary');
    newReminderBtn.addEventListener('click', () => {
        const title = prompt("New Reminder Title:");
        if (title) {
            const time = prompt("Time (e.g. 10:00 AM):", "12:00 PM");
            if (title && time) {
                addNewReminder(title, time);
                showNotification("Reminder added successfully!");
            }
        }
    });

    // Individual Reminder Actions (The "..." kebab menu)
    const moreBtns = document.querySelectorAll('.reminder-item .btn-icon');
    moreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Prevent event bubbling if needed
            e.stopPropagation();
            const action = confirm("Mark this reminder as complete?");
            if (action) {
                // Remove the reminder item visually
                const item = btn.closest('.reminder-item');
                item.style.opacity = '0.5';
                item.style.pointerEvents = 'none';
                showNotification("Reminder marked as complete.");
            }
        });
    });

    // "View All" Button
    const viewAllBtn = document.querySelector('.email-item').parentElement.nextElementSibling.querySelector('button');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', () => {
            showNotification("Loading all emails...");
        });
    }

    // 3. Footer Links
    const footerLinks = document.querySelectorAll('.footer-link');
    footerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Stop hash jump
            const linkText = link.textContent;
            showNotification(`Opening ${linkText}...`);
        });
    });

    // Helper: Simple Notification Toast
    function showNotification(message) {
        // Create toast element
        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.right = '20px';
        toast.style.backgroundColor = '#111827';
        toast.style.color = '#fff';
        toast.style.padding = '12px 24px';
        toast.style.borderRadius = '8px';
        toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        toast.style.zIndex = '1000';
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(100px)';
        toast.style.transition = 'all 0.3s ease';

        document.body.appendChild(toast);

        // Animate in
        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        });

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // Helper: Add Reminder to UI
    function addNewReminder(title, time) {
        const list = document.querySelector('.reminder-list');
        const newItem = document.createElement('div');
        newItem.className = 'reminder-item animate-fade-in';
        newItem.innerHTML = `
            <div class="reminder-time">${time}</div>
            <div class="reminder-content">
                <div class="reminder-title">${title}</div>
                <div class="reminder-desc">User Created</div>
            </div>
            <button class="btn-icon"><i data-lucide="more-horizontal" size="16"></i></button>
        `;
        // Insert at top
        list.insertBefore(newItem, list.firstChild);

        // Re-initialize icons for the new element
        lucide.createIcons();

        // Add click handler to new button
        const newBtn = newItem.querySelector('.btn-icon');
        newBtn.addEventListener('click', () => {
            const action = confirm("Mark this reminder as complete?");
            if (action) {
                newItem.style.opacity = '0.5';
                newItem.style.pointerEvents = 'none';
                showNotification("Reminder marked as complete.");
            }
        });
    }

    console.log('Notify App Interactive Logic Loaded');
});
