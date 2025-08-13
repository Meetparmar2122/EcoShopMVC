document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    message: document.getElementById('message').value.trim()
  };

  fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })
  .then(res => res.json())
  .then(data => {
    document.getElementById('responseMessage').innerHTML = `<span class="green-text">Message sent successfully!</span>`;
    document.getElementById('contactForm').reset();
  })
  .catch(err => {
    console.error(err);
    document.getElementById('responseMessage').innerHTML = `<span class="red-text">Error sending message.</span>`;
  });
});
