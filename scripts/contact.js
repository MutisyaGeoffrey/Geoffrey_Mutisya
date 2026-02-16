// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Show sending status
            formStatus.innerHTML = '📤 Sending message...';
            formStatus.style.color = 'var(--text-secondary)';
            
            // Get form data
            const formData = new FormData(form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };
            
            try {
                const response = await fetch('https://formspree.io/f/xojnwvkg', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                
                if (response.ok) {
                    formStatus.innerHTML = '✅ Message sent successfully! I\'ll get back to you soon.';
                    formStatus.style.color = '#10b981';
                    form.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                formStatus.innerHTML = '❌ Failed to send message. Please try again or email directly.';
                formStatus.style.color = '#ef4444';
                console.error('Contact form error:', error);
            }
            
            // Clear status after 5 seconds
            setTimeout(() => {
                formStatus.innerHTML = '';
            }, 5000);
        });
    }
});