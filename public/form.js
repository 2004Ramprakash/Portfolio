const form = document.getElementById('form'); // make sure id="form" in HTML

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };
 console.log("Form data being sent:", formData);
  try {
    const response = await fetch('/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify(formData)
    });

    console.log(await response.json()); // {success:true}
    form.reset();

  } catch (err) {
    console.error(err);
  }
});
