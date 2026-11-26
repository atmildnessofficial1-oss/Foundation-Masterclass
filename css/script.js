const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (!(contactForm instanceof HTMLFormElement) || !(formStatus instanceof HTMLElement)) {
    throw new Error('Contact form or status message is missing from the page.');
}

const nameField = contactForm.elements.namedItem('fullName');
const emailField = contactForm.elements.namedItem('email');
const messageField = contactForm.elements.namedItem('message');
const phoneField = contactForm.elements.namedItem('phone');
const subjectField = contactForm.elements.namedItem('subject');

if (
    !(nameField instanceof HTMLInputElement) ||
    !(emailField instanceof HTMLInputElement) ||
    !(messageField instanceof HTMLTextAreaElement)
) {
    throw new Error('One or more contact form fields are missing or have the wrong type.');
}

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    nameField.value = nameField.value.trim();
    emailField.value = emailField.value.trim();
    messageField.value = messageField.value.trim();

    nameField.setCustomValidity(nameField.value ? '' : 'Please enter your name.');
    messageField.setCustomValidity(messageField.value ? '' : 'Please enter a message.');

    if (!contactForm.checkValidity()) {
        formStatus.textContent = 'Please complete each field with a valid email address.';
        formStatus.className = 'form-status error';
        contactForm.reportValidity();
        return;
    }

    const requestedSubject = subjectField instanceof HTMLInputElement ? subjectField.value.trim() : '';
    const phone = phoneField instanceof HTMLInputElement ? phoneField.value.trim() : '';
    const subject = requestedSubject || `Website enquiry from ${nameField.value}`;
    const body = `Name: ${nameField.value}\nEmail: ${emailField.value}${phone ? `\nPhone: ${phone}` : ''}${requestedSubject ? `\nSubject: ${requestedSubject}` : ''}\n\nMessage:\n${messageField.value}`;
    const mailto = `mailto:atmildnessofficial@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formStatus.textContent = 'Your email app should open with a draft. Review it and send it there.';
    formStatus.className = 'form-status success';
    window.location.href = mailto;
});

contactForm.addEventListener('input', () => {
    nameField.setCustomValidity('');
    messageField.setCustomValidity('');
    formStatus.textContent = '';
    formStatus.className = 'form-status';
});
