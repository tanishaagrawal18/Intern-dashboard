document.addEventListener('DOMContentLoaded', () => {
    const profileName = document.querySelector('.profile-name');
    const referralCode = document.getElementById('referral-code');
    const totalDonations = document.getElementById('total-donations');
    const leaderboardList = document.getElementById('leaderboard-list');

    // Fetch data from the backend API
    fetch('/api/interns')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            // Update intern details
            const intern = data.internDetails;
            if (profileName && referralCode && totalDonations) {
                profileName.textContent = intern.name;
                referralCode.textContent = intern.referralCode;
                totalDonations.textContent = `₹${intern.totalDonations.toLocaleString()}`;
            }

            // Update leaderboard
            const leaderboard = data.leaderboard;
            if (leaderboardList) {
                leaderboardList.innerHTML = ''; // Clear previous content
                leaderboard.forEach(intern => {
                    const listItem = document.createElement('li');
                    listItem.innerHTML = `
                        <span class="leaderboard-name">${intern.name}</span>
                        <span class="leaderboard-donations">₹${intern.totalDonations.toLocaleString()}</span>
                    `;
                    leaderboardList.appendChild(listItem);
                });
            }
        })
        .catch(error => {
            console.error('Error fetching intern data:', error);
            // Fallback for dashboard
            if (profileName) profileName.textContent = 'Data not available';
            if (referralCode) referralCode.textContent = 'N/A';
            if (totalDonations) totalDonations.textContent = '₹0';
            if (leaderboardList) leaderboardList.innerHTML = '<li>Error loading leaderboard.</li>';
        });
});