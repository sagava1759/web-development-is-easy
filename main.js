const feedbackForm = document.querySelector("#feedback-form");

if (feedbackForm instanceof HTMLFormElement) {
    const feedbackMessage = document.querySelector("#feedback-message");
    const feedbackName = document.querySelector("#feedback-name");
    const feedbackStatus = document.querySelector("#feedback-status");
    const smsLink = document.querySelector("#feedback-sms");

    if (
        feedbackMessage instanceof HTMLTextAreaElement &&
        feedbackName instanceof HTMLInputElement &&
        feedbackStatus instanceof HTMLElement &&
        smsLink instanceof HTMLAnchorElement
    ) {
        feedbackMessage.addEventListener("input", () => {
            feedbackMessage.setCustomValidity("");
        });

        feedbackForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const message = feedbackMessage.value.trim();
            if (!message) {
                feedbackMessage.setCustomValidity("Please enter your feedback.");
                feedbackMessage.reportValidity();
                return;
            }

            feedbackMessage.setCustomValidity("");
            const sender = feedbackName.value.trim();
            const text = sender
                ? `Feedback for Ongata Academy from ${sender}:\n\n${message}`
                : `Feedback for Ongata Academy:\n\n${message}`;
            smsLink.href = `sms:+254120040110?body=${encodeURIComponent(text)}`;
            smsLink.hidden = false;
            feedbackStatus.textContent = "Your messaging app is opening with the number and message. Review it and tap Send to deliver your feedback.";
            window.location.href = smsLink.href;
            smsLink.focus();
        });
    }
}