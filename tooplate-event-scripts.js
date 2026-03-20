/* JavaScript Document

Tooplate 2152 Event Invitation

https://www.tooplate.com/view/2152-event-invitation

*/

// Dark Mode Toggle
const lightModeBtn = document.getElementById('lightMode');
const darkModeBtn = document.getElementById('darkMode');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);

// Update active state
if (currentTheme === 'dark') {
   darkModeBtn.classList.add('active');
} else {
   lightModeBtn.classList.add('active');
}

lightModeBtn.addEventListener('click', () => {
   htmlElement.setAttribute('data-theme', 'light');
   localStorage.setItem('theme', 'light');
   lightModeBtn.classList.add('active');
   darkModeBtn.classList.remove('active');
});

darkModeBtn.addEventListener('click', () => {
   htmlElement.setAttribute('data-theme', 'dark');
   localStorage.setItem('theme', 'dark');
   darkModeBtn.classList.add('active');
   lightModeBtn.classList.remove('active');
});

// Countdown Timer
function updateCountdown() {
   const eventDate = new Date('2026-04-25T19:00:00').getTime();
   const now = new Date().getTime();
   const difference = eventDate - now;

   if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      document.getElementById('days').textContent = String(days).padStart(2, '0');
      document.getElementById('hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
      document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
   } else {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
   }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Form Handling with WhatsApp Only
const rsvpForm = document.getElementById('rsvpForm');
const successMessage = document.getElementById('successMessage');

// !!! IMPORTANT: REPLACE THIS WITH YOUR WHATSAPP NUMBER !!!
// Include country code without the plus sign
// Example Kenya: 254712345678
// Example USA: 12345678901
const YOUR_WHATSAPP_NUMBER = '254745046051'; // CHANGE THIS TO YOUR NUMBER!

rsvpForm.addEventListener('submit', function (e) {
   e.preventDefault();

   // Get form values
   const firstName = document.getElementById('firstName').value;
   const lastName = document.getElementById('lastName').value;
   const email = document.getElementById('email').value;
   const phone = document.getElementById('phone').value;
   const attending = document.querySelector('input[name="attending"]:checked');
   const guests = document.getElementById('guests').value;
   const dietary = document.getElementById('dietary').value;

   // Validation - check required fields
   if (!firstName || !lastName || !email || !attending) {
      alert('Please fill in all required fields (*)');
      return;
   }

   // Format attendance text 
   let attendingText = '';
   if (attending.value === 'yes') {
      attendingText = '✅ YES - Will be there!';
   } else if (attending.value === 'no') {
      attendingText = '❌ NO - Can\'t make it';
   } else {
      attendingText = '🤔 MAYBE - Not sure yet';
   }

   // Create formatted WhatsApp message
   const message = `🎉 *NEW RSVP RECEIVED!* 🎉%0A%0A
━━━━━━━━━━━━━━━━━━━━━━%0A
*👤 PERSONAL DETAILS*%0A
━━━━━━━━━━━━━━━━━━━━━━%0A
*Name:* ${firstName} ${lastName}%0A
*Email:* ${email}%0A
*Phone:* ${phone || 'Not provided'}%0A%0A

━━━━━━━━━━━━━━━━━━━━━━%0A
*📋 EVENT RSVP*%0A
━━━━━━━━━━━━━━━━━━━━━━%0A
*Attendance:* ${attendingText}%0A
*Number of Guests:* ${guests}%0A
*Dietary Restrictions:* ${dietary || 'None'}%0A%0A

━━━━━━━━━━━━━━━━━━━━━━%0A
*⏰ Submitted:* ${new Date().toLocaleString()}%0A
━━━━━━━━━━━━━━━━━━━━━━%0A%0A
From the Boys Get Together Invitation! 🔥`;

   // Create WhatsApp URL
   const whatsappUrl = `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${message}`;

   // Show success message
   successMessage.classList.add('show');
   
   // Clear the form
   rsvpForm.reset();
   
   // Hide success message after 3 seconds
   setTimeout(() => {
      successMessage.classList.remove('show');
   }, 3000);
   
   // Scroll to success message
   successMessage.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
   });
   
   // Open WhatsApp with the pre-filled message
   // Small delay to ensure success message is visible
   setTimeout(() => {
      window.open(whatsappUrl, '_blank');
   }, 500);
   
   // Log to console for debugging
   console.log('RSVP submitted! Opening WhatsApp...');
   console.log('Message:', message.replace(/%0A/g, '\n'));
});