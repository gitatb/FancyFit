document.addEventListener('DOMContentLoaded', () => {
    const timeDisplay = document.getElementById('time-display');
    const dateDisplay = document.getElementById('date-display');
    const stepsDisplay = document.getElementById('steps-display');
    const hrDisplay = document.getElementById('hr-display');
    const syncIcon = document.getElementById('sync-icon');
    const notificationToast = document.getElementById('notification-toast');
    const watchScreen = document.getElementById('watch-screen');
    const watchCase = document.querySelector('.watch-case');
    const btnSync = document.getElementById('btn-sync');
    const btnUpdateUI = document.getElementById('btn-update-ui');

    let isPixelMode = false;

    // Clock Logic
    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        timeDisplay.textContent = `${hours}:${minutes}`;

        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        dateDisplay.textContent = now.toLocaleDateString('en-US', options);
    }

    setInterval(updateClock, 1000);
    updateClock();

    // Mock Stats Logic
    let steps = 4520;
    let hr = 72;

    function updateStats() {
        // Randomly increment stats slightly
        if (Math.random() > 0.7) steps += Math.floor(Math.random() * 10);
        if (Math.random() > 0.8) hr = 60 + Math.floor(Math.random() * 40);

        stepsDisplay.textContent = steps;
        hrDisplay.textContent = hr;
    }

    setInterval(updateStats, 3000);
    updateStats();

    // Sync Logic
    btnSync.addEventListener('click', () => {
        syncIcon.classList.remove('hidden');
        syncIcon.classList.add('spinning');
        notificationToast.classList.add('hidden'); // Hide any previous toast

        // Simulate sync delay
        setTimeout(() => {
            syncIcon.classList.remove('spinning');
            syncIcon.classList.add('hidden');

            // Show success toast
            notificationToast.textContent = "Synced with Phone & Tablet";
            notificationToast.classList.remove('hidden');

            // Hide toast after a few seconds
            setTimeout(() => {
                notificationToast.classList.add('hidden');
            }, 3000);
        }, 2000);
    });

    // UI Update Logic
    btnUpdateUI.addEventListener('click', () => {
        isPixelMode = !isPixelMode;
        if (isPixelMode) {
            watchScreen.classList.add('pixel-mode');
            watchScreen.classList.remove('fitbit-mode');
            watchCase.style.borderRadius = '50%';
            btnUpdateUI.textContent = "Revert UI (Pixel -> Fitbit)";
        } else {
            watchScreen.classList.remove('pixel-mode');
            watchScreen.classList.add('fitbit-mode');
            watchCase.style.borderRadius = '15px';
            btnUpdateUI.textContent = "Update UI (Fitbit -> Pixel)";
        }
    });

    // Initialize in Fitbit mode
    watchScreen.classList.add('fitbit-mode');
    watchCase.style.borderRadius = '15px';
});
