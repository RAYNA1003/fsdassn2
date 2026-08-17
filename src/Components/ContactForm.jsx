import { useState } from "react";

function ContactForm() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [errors, setErrors] = useState({});

    const [submitted, setSubmitted] = useState(false);


    // Runs whenever the user types
    function handleChange(event) {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }


    // Check whether the form is valid
    function validateForm() {

        const newErrors = {};

        if (formData.name.trim() === "") {
            newErrors.name = "Name is required";
        }

        if (formData.email.trim() === "") {
            newErrors.email = "Email is required";
        }
        else if (!formData.email.includes("@")) {
            newErrors.email = "Enter a valid email";
        }

        if (formData.message.trim() === "") {
            newErrors.message = "Message is required";
        }

        return newErrors;
    }


    // Runs when Submit is clicked
    function handleSubmit(event) {

        event.preventDefault();

        const validationErrors = validateForm();

        setErrors(validationErrors);

        // If there are errors, don't submit
        if (Object.keys(validationErrors).length > 0) {
            setSubmitted(false);
            return;
        }

        // Form is valid
        setSubmitted(true);

        console.log("Form submitted:", formData);

        // Clear the form
        setFormData({
            name: "",
            email: "",
            message: ""
        });
    }


    return (
        <form
            className="contact-form"
            onSubmit={handleSubmit}
        >

            <label htmlFor="name">
                Name
            </label>

            <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
            />

            {errors.name && (
                <p className="error">
                    {errors.name}
                </p>
            )}


            <label htmlFor="email">
                Email
            </label>

            <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
            />

            {errors.email && (
                <p className="error">
                    {errors.email}
                </p>
            )}


            <label htmlFor="message">
                Message
            </label>

            <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
            ></textarea>

            {errors.message && (
                <p className="error">
                    {errors.message}
                </p>
            )}


            <button
                type="submit"
                className="button submit-button"
            >
                Send Message
            </button>


            {submitted && (
                <p className="success">
                    Message sent successfully! 🎉
                </p>
            )}

        </form>
    );
}

export default ContactForm;