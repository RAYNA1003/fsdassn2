import ContactForm from "../components/ContactForm";

function Contact() {
    return (
        <main className="contact-page">
            <section className="contact-section">
                <div className="contact-heading">
                <h1>Contact Me</h1>

                <p>
                    Feel free to get in touch with me.
                </p>
</div>
<div className="contact-container">
                <ContactForm />
                </div>
            </section>
        </main>
    );
}

export default Contact;