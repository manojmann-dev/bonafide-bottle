import React, { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Helmet } from "react-helmet-async";

import AOS from "aos";
import "aos/dist/aos.css";

import "./contactus-style.css"; 
import {
    FaUser,
    FaEnvelope,
    FaPhoneAlt,
    FaBuilding,
    FaWineBottle,
    FaCalendarAlt,
} from "react-icons/fa";
import { PiMapPinLight } from "react-icons/pi";
import { PiPhoneLight } from "react-icons/pi";
import { PiEnvelopeLight } from "react-icons/pi";
import { PiClockLight } from "react-icons/pi";


const ContactSection = () => {
    useEffect(() => {

        AOS.init({

            duration: 1200,

            once: false,

            mirror: true,

            offset: 80,

            easing: "ease-out-cubic",

        });

    }, []);

    const pending = useRef(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formStatus, setFormStatus] = useState({
        type: "",
        message: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (pending.current) return;

        const form = e.currentTarget;
        if (Array.from(form.elements).some(field => field.required && !field.value.trim())) {
            setFormStatus({ type: "error", message: "Please complete all required fields." });
            return;
        }
        pending.current = true;
        setIsSubmitting(true);
        setFormStatus({ type: "", message: "" });

        try {
            const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
            const templateId =
                import.meta.env.VITE_EMAILJS_ENQUIRY_TEMPLATE_ID?.trim() ||
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

            if (!serviceId || !templateId || !publicKey) {
                setFormStatus({
                    type: "error",
                    message: "Online enquiries are temporarily unavailable. Please contact us directly.",
                });
                return;
            }

            await emailjs.sendForm(
                serviceId,
                templateId,
                form,
                { publicKey }
            );

            setFormStatus({
                type: "success",
                message: "Thank you! Your enquiry has been sent successfully.",
            });
            form.reset();
        } catch (error) {
            console.error("EmailJS enquiry failed", Number(error?.status) || "unknown");
            setFormStatus({
                type: "error",
                message: "Sorry, your enquiry could not be sent. Please check your details and try again.",
            });
        } finally {
            pending.current = false;
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Helmet>

                {/* PAGE TITLE */}
                <title>
                    Contact Us | Bonafide Premium Glass Bottled Water
                </title>



                {/* BASIC SEO */}
                <meta
                    name="description"
                    content="Contact Bonafide for premium glass bottled water solutions for hotels, restaurants, weddings, events, and corporate hospitality experiences."
                />

                <meta
                    name="keywords"
                    content="contact Bonafide, premium bottled water contact, glass bottled water supplier, luxury hospitality water, restaurant bottled water, hotel water supplier"
                />

                <meta
                    name="robots"
                    content="index, follow"
                />



                {/* OPEN GRAPH SEO */}
                <meta
                    property="og:type"
                    content="website"
                />

                <meta
                    property="og:site_name"
                    content="Bonafide"
                />

                <meta
                    property="og:title"
                    content="Contact Bonafide Premium Glass Bottled Water"
                />

                <meta
                    property="og:description"
                    content="Get in touch with Bonafide for premium hospitality bottled water solutions."
                />

                <meta
                    property="og:image"
                    content="https://yourwebsite.com/images/contact-banner.jpg"
                />

                <meta
                    property="og:url"
                    content="https://bonafidewater.com/contact-us"
                />



                {/* TWITTER SEO */}
                <meta
                    name="twitter:card"
                    content="summary_large_image"
                />

                <meta
                    name="twitter:title"
                    content="Contact Bonafide"
                />

                <meta
                    name="twitter:description"
                    content="Connect with Bonafide for luxury glass bottled water hospitality solutions."
                />

                <meta
                    name="twitter:image"
                    content="https://yourwebsite.com/images/contact-banner.jpg"
                />



                {/* CANONICAL URL */}
                <link
                    rel="canonical"
                    href="https://bonafidewater.com/contact-us"
                />

            </Helmet>

            <section className="abt-banner-wrapper d-flex justify-content-center align-items-center">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12">
                                <div className="header-banner">
                                    <h1 className="abt-banner-head"
                                        data-aos="fade-up"
                                        data-aos-delay="1000"
                                    > Contact Us</h1>
                                    <p
                                        data-aos="fade-up"
                                        data-aos-delay="1000"
                                    > Connect with Bonafide for elegant glass bottled water solutions. </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="contact-section py-5">

                    <div className="container py-5">


                        {/* SECTION HEADING */}
                        <div className="text-center mb-5">

                            <span className="text-uppercase contact-tagline"
                                data-aos="fade-up"
                                data-aos-delay="1000"
                            >

                                Contact Bonafide

                            </span>

                            <h2 className="contact-heading mt-3"
                                data-aos="fade-up"
                                data-aos-delay="1200"
                            >

                                Let’s Connect With Bonafide

                            </h2>

                            <p className="contact-description mx-auto mt-3"
                                data-aos="fade-up"
                                data-aos-delay="1300"
                            >

                                Get in touch with our team for hospitality partnerships,
                                premium water supply services, and business inquiries.

                            </p>

                        </div>



                        <div className="row g-5 align-items-stretch">


                            {/* LEFT CONTACT INFO */}
                            <div className="col-lg-5">

                                <div className="contact-info-wrapper h-100">


                                    {/* CONTACT CARD */}
                                    <div className="contact-info-card"
                                        data-aos="fade-up"
                                        data-aos-delay="1000"
                                    >

                                        <div className="contact-icon">

                                            <PiMapPinLight size={40}/>

                                        </div>

                                        <div>

                                            <h5 className="fw-bold mb-2">

                                                Office Address

                                            </h5>

                                            <p className="mb-0 text-muted">

                                                Village Kandola Kalan, Talwan Road,
                                                Near Gurdwara Alsheed Baba Natha Singh,
                                                Nurmahal, Dist-Jalandhar, Punjab

                                            </p>

                                        </div>

                                    </div>



                                    {/* CONTACT CARD */}
                                    <div className="contact-info-card"
                                        data-aos="fade-up"
                                        data-aos-delay="1200"
                                    >

                                        <div className="contact-icon">

                                            <PiPhoneLight size={40} />

                                        </div>

                                        <div>

                                            <h5 className="fw-bold mb-2">

                                                Phone Number

                                            </h5>

                                            <p className="mb-0 text-muted">

                                               (+91) 6280-427055

                                            </p>

                                        </div>

                                    </div>



                                    {/* CONTACT CARD */}
                                    <div className="contact-info-card"
                                        data-aos="fade-up"
                                        data-aos-delay="1400"
                                    >

                                        <div className="contact-icon">

                                            <PiEnvelopeLight size={40} />

                                        </div>

                                        <div>

                                            <h5 className="fw-bold mb-2">

                                                Email Address

                                            </h5>

                                            <p className="mb-0 text-muted">

                                                bonafideminerals@gmail.com

                                            </p>

                                        </div>

                                    </div>



                                    {/* CONTACT CARD */}
                                    <div className="contact-info-card"
                                        data-aos="fade-up"
                                        data-aos-delay="1600"
                                    >

                                        <div className="contact-icon">

                                            <PiClockLight  size={40} />

                                        </div>

                                        <div>

                                            <h5 className="fw-bold mb-2">

                                                Working Hours

                                            </h5>

                                            <p className="mb-0 text-muted">

                                                Monday - Saturday
                                                <br />
                                                9:00 AM - 6:00 PM

                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>



                            {/* RIGHT FORM */}
                            <div className="col-lg-7">

                                <div className="contact-form-wrapper">

                                    <form onSubmit={handleSubmit}>

                                        <div className="row g-4"
                                            data-aos="zoom-in"
                                            data-aos-delay="1200"
                                        >


                                            {/* FULL NAME */}
                                            <div className="col-md-6">

                                                <label htmlFor="contact-fullname" className="form-label">

                                                    Full Name

                                                </label>

                                                <div className="input-group custom-group">

                                                    <span className="input-group-text">

                                                        <FaUser />

                                                    </span>

                                                    <input
                                                        type="text"
                                                        id="contact-fullname" name="fullname"
                                                        className="form-control custom-input"
                                                        placeholder="Enter your full name"
                                                        autoComplete="name"
                                                        required
                                                        maxLength={100}
                                                    />

                                                </div>

                                            </div>



                                            {/* EMAIL */}
                                            <div className="col-md-6">

                                                <label htmlFor="contact-youremail" className="form-label">

                                                    Email Address

                                                </label>

                                                <div className="input-group custom-group">

                                                    <span className="input-group-text">

                                                        <FaEnvelope />

                                                    </span>

                                                    <input
                                                        type="email"
                                                        id="contact-youremail" name="youremail"
                                                        className="form-control custom-input"
                                                        placeholder="Enter your email"
                                                        autoComplete="email"
                                                        required
                                                        maxLength={254}
                                                    />

                                                </div>

                                            </div>



                                            {/* PHONE */}
                                            <div className="col-md-6">

                                                <label htmlFor="contact-yourphone" className="form-label">

                                                    Phone Number

                                                </label>

                                                <div className="input-group custom-group">

                                                    <span className="input-group-text">

                                                        <FaPhoneAlt />

                                                    </span>

                                                    <input
                                                        type="tel"
                                                        id="contact-yourphone" name="yourphone"
                                                        className="form-control custom-input"
                                                        placeholder="Enter your phone number"
                                                        autoComplete="tel"
                                                        required
                                                        maxLength={30}
                                                    />

                                                </div>

                                            </div>



                                            {/* BUSINESS NAME */}
                                            <div className="col-md-6">

                                                <label htmlFor="contact-business_name" className="form-label">

                                                    Business Name

                                                </label>

                                                <div className="input-group custom-group">

                                                    <span className="input-group-text">

                                                        <FaBuilding />

                                                    </span>

                                                    <input
                                                        type="text"
                                                        id="contact-business_name" name="business_name"
                                                        className="form-control custom-input"
                                                        placeholder="Enter business name"
                                                        maxLength={150}
                                                    />

                                                </div>

                                            </div>



                                            {/* SERVICE TYPE */}
                                            <div className="col-md-6">

                                                <label htmlFor="contact-service_type" className="form-label">

                                                    Service Type

                                                </label>

                                                <div className="input-group custom-group">

                                                    <span className="input-group-text">

                                                        <FaWineBottle />

                                                    </span>

                                                    <select
                                                        id="contact-service_type" name="service_type"
                                                        className="form-select custom-input"
                                                        defaultValue=""
                                                        required
                                                    >

                                                        <option value="" disabled>
                                                            Select Service
                                                        </option>

                                                        <option value="Hotels & Restaurants">
                                                            Hotels & Restaurants
                                                        </option>

                                                        <option value="Events & Weddings">
                                                            Events & Weddings
                                                        </option>

                                                        <option value="Corporate Supply">
                                                            Corporate Supply
                                                        </option>

                                                    </select>

                                                </div>

                                            </div>



                                            {/* EVENT DATE */}
                                            <div className="col-md-6">

                                                <label htmlFor="contact-event_date" className="form-label">

                                                    Event / Delivery Date

                                                </label>

                                                <div className="input-group custom-group">

                                                    <span className="input-group-text">

                                                        <FaCalendarAlt />

                                                    </span>

                                                    <input
                                                        type="date"
                                                        id="contact-event_date" name="event_date"
                                                        className="form-control custom-input"
                                                    />

                                                </div>

                                            </div>



                                            {/* MESSAGE */}
                                            <div className="col-12">

                                                <label htmlFor="contact-message" className="form-label">

                                                    Additional Information

                                                </label>

                                                <textarea
                                                    rows="6"
                                                    id="contact-message" name="message"
                                                    className="form-control custom-textarea"
                                                    placeholder="Write your requirements..."
                                                    maxLength={5000}
                                                ></textarea>

                                            </div>



                                            {/* BUTTON */}
                                            <div className="col-12 text-center">

                                                {formStatus.message && (
                                                    <p
                                                        className={formStatus.type === "success" ? "alert alert-success mt-3" : "alert alert-danger mt-3"}
                                                        role="status"
                                                        aria-live="polite"
                                                    >
                                                        {formStatus.message}
                                                    </p>
                                                )}

                                                <button
                                                    type="submit"
                                                    className="btn btn-dark rounded-pill px-5 py-3"
                                                    disabled={isSubmitting}
                                                >
                                                    {isSubmitting ? "Sending Enquiry..." : "Submit Enquiry"}
                                                </button>

                                            </div>

                                        </div>

                                    </form>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* GOOGLE MAP SECTION */}
            <section className="map-section pb-5">

                <div className="container-fluid">

                    <div className="map-wrapper"
                        data-aos="zoom-in"
                        data-aos-delay="1000"
                    >
                        <iframe
                            title="Google Map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3417.7946910747287!2d75.6057788!3d31.0598146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a65003d5c1391%3A0x1050c374638ef2a5!2sbonafide%20minerals!5e0!3m2!1sen!2sin!4v1779448963799!5m2!1sen!2sin"
                            width="100%"
                            height="500"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>

                    </div>

                </div>

            </section>
        </>
    );
};

export default ContactSection;
