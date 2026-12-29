
import React, { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Helmet } from "react-helmet-async";

import AOS from "aos";
import "aos/dist/aos.css";

import {
    FaMapMarkerAlt,
    FaBriefcase,
    FaClock,
    FaMoneyBillWave,
    FaArrowLeft,
    FaTimes,
} from "react-icons/fa";

import { Link, useParams } from "react-router-dom";

import jobsData from "../data/jobsData";

import "./career-details-style.css";

const CareerDetailsPage = () => {

    const { slug } = useParams();

    const [showPopup, setShowPopup] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formStatus, setFormStatus] = useState({
        type: "",
        message: ""
    });

    const formRef = useRef(null);

    const job = jobsData.find(
        (item) => item.slug === slug
    );


    // AOS INITIALIZATION
    useEffect(() => {

        AOS.init({
            duration: 1200,
            once: false,
            mirror: true,
            offset: 80,
            easing: "ease-out-cubic",
        });

    }, []);


    // OPEN APPLICATION POPUP FROM URL HASH
    useEffect(() => {

        if (window.location.hash === "#apply" && job?.available) {
            setShowPopup(true);
        }

    }, [slug, job?.available]);


    // EMAILJS APPLICATION SUBMISSION
    const handleApplicationSubmit = async (e) => {

        e.preventDefault();

        // Prevent duplicate submissions
        if (isSubmitting) return;

        // Check form reference
        const form = formRef.current;

        if (!form) {
            console.error("Application form not found.");
            return;
        }

        // Clear previous status
        setFormStatus({
            type: "",
            message: ""
        });

        // Check form values in Console
        const formData = new FormData(form);

        console.log("========== CAREER FORM DATA ==========");

        for (const [key, value] of formData.entries()) {
            console.log(`${key}:`, value);
        }

        console.log("======================================");

        setIsSubmitting(true);

        try {

            // EMAILJS CONFIGURATION
            const serviceId =
                import.meta.env.VITE_EMAILJS_SERVICE_ID;

            const templateId =
                import.meta.env.VITE_EMAILJS_CAREER_TEMPLATE_ID;

            const publicKey =
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY;


            console.log("========== EMAILJS CONFIGURATION ==========");
            console.log("Service ID:", serviceId);
            console.log("Template ID:", templateId);
            console.log("Public Key Available:", Boolean(publicKey));
            console.log("===========================================");


            // CHECK ENVIRONMENT VARIABLES
            if (!serviceId || !templateId || !publicKey) {

                throw new Error(
                    "EmailJS configuration is missing. Please check your .env file."
                );

            }


            console.log("Sending application request to EmailJS...");


            // SEND FORM DATA TO EMAILJS
            const response = await emailjs.sendForm(
                serviceId,
                templateId,
                form,
                {
                    publicKey: publicKey
                }
            );


            // CHECK EMAILJS RESPONSE
            console.log("========== EMAILJS RESPONSE ==========");
            console.log("Status:", response.status);
            console.log("Response:", response.text);
            console.log("======================================");


            if (response.status !== 200) {
                throw new Error("EmailJS could not accept your application.");
            }


            // SUCCESS MESSAGE
            setFormStatus({
                type: "success",
                message: "Your job application has been submitted successfully!"
            });


            // RESET FORM AFTER SUCCESSFUL SUBMISSION
            form.reset();


        } catch (error) {

            // ERROR DETAILS IN CONSOLE
            console.error("========== EMAILJS ERROR ==========");
            console.error("Error:", error);
            console.error("Status:", error?.status);
            console.error("Message:", error?.text || error?.message);
            console.error("===================================");


            // ERROR MESSAGE
            setFormStatus({
                type: "error",
                message:
                    error?.text ||
                    error?.message ||
                    "Unable to submit your application. Please try again."
            });


        } finally {

            // STOP LOADING
            setIsSubmitting(false);

        }

    };


    // CLOSE POPUP
    const handleClosePopup = () => {

        if (isSubmitting) return;

        setShowPopup(false);

        setFormStatus({
            type: "",
            message: ""
        });

    };


    // JOB NOT FOUND
    if (!job) {

        return <h2>Job Not Found</h2>;

    }


    return (

        <>

            <Helmet>

                {/* PAGE TITLE */}
                <title>
                    {`${job.title} | Careers at Bonafide`}
                </title>


                {/* BASIC SEO */}
                <meta
                    name="description"
                    content={job.description}
                />

                <meta
                    name="keywords"
                    content={`${job.title}, Bonafide careers, hospitality jobs, premium bottled water jobs, ${job.location}`}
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
                    content={`${job.title} | Careers at Bonafide`}
                />

                <meta
                    property="og:description"
                    content={job.description}
                />

                <meta
                    property="og:image"
                    content="https://yourwebsite.com/images/career-banner.jpg"
                />

                <meta
                    property="og:url"
                    content={`https://bonafidewater.com/career/${job.slug}`}
                />


                {/* TWITTER SEO */}
                <meta
                    name="twitter:card"
                    content="summary_large_image"
                />

                <meta
                    name="twitter:title"
                    content={`${job.title} | Bonafide`}
                />

                <meta
                    name="twitter:description"
                    content={job.description}
                />

                <meta
                    name="twitter:image"
                    content="https://www.bonafideminerals.com/assets/about-banner-bg-DwXds0WE.png"
                />


                {/* CANONICAL URL */}
                <link
                    rel="canonical"
                    href={`https://bonafidewater.com/career/${job.slug}`}
                />

            </Helmet>


            {/* HERO */}
            <section className="career-details-hero">

                <div className="container">

                    <div className="row justify-content-center">

                        <div className="col-lg-9 text-center">

                            <span
                                className="career-detail-tag"
                                data-aos="zoom-in"
                                data-aos-delay="1200"
                            >
                                Career Opportunity
                            </span>


                            <h1
                                className="career-detail-heading mt-4"
                                data-aos="fade-up"
                                data-aos-delay="1200"
                            >
                                {job.title}
                            </h1>

                        </div>

                    </div>

                </div>

            </section>



            {/* CONTENT */}
            <section className="career-details-section py-5">

                <div className="container">

                    <div className="row justify-content-center">

                        <div className="col-lg-9">

                            <div className="career-details-card">


                                {/* META */}
                                <div className="career-meta">

                                    <span
                                        data-aos="fade-up"
                                        data-aos-delay="900"
                                    >
                                        <FaMapMarkerAlt />
                                        {job.location}
                                    </span>


                                    <span
                                        data-aos="fade-up"
                                        data-aos-delay="1000"
                                    >
                                        <FaBriefcase />
                                        {job.type}
                                    </span>


                                    <span
                                        data-aos="fade-up"
                                        data-aos-delay="1100"
                                    >
                                        <FaClock />
                                        {job.experience}
                                    </span>


                                    <span
                                        data-aos="fade-up"
                                        data-aos-delay="1200"
                                    >
                                        <FaMoneyBillWave />
                                        {job.salary}
                                    </span>

                                </div>



                                {/* DESCRIPTION */}
                                <div className="career-content">

                                    <h3
                                        data-aos="fade-up"
                                        data-aos-delay="1200"
                                    >
                                        Job Overview
                                    </h3>


                                    <p
                                        data-aos="fade-up"
                                        data-aos-delay="1200"
                                    >
                                        {job.fullDescription}
                                    </p>



                                    {/* RESPONSIBILITIES */}
                                    <h3
                                        className="mt-5"
                                        data-aos="fade-up"
                                        data-aos-delay="900"
                                    >
                                        Responsibilities
                                    </h3>


                                    <ul>

                                        {job.responsibilities.map(
                                            (item, index) => (

                                                <li
                                                    key={index}
                                                    data-aos="fade-up"
                                                    data-aos-delay={index * 100}
                                                >
                                                    {item}
                                                </li>

                                            )
                                        )}

                                    </ul>



                                    {/* REQUIREMENTS */}
                                    <h3
                                        className="mt-5"
                                        data-aos="fade-up"
                                        data-aos-delay="900"
                                    >
                                        Requirements
                                    </h3>


                                    <ul>

                                        {job.requirements.map(
                                            (item, index) => (

                                                <li
                                                    key={index}
                                                    data-aos="fade-up"
                                                    data-aos-delay={index * 100}
                                                >
                                                    {item}
                                                </li>

                                            )
                                        )}

                                    </ul>

                                </div>



                                {/* BUTTONS */}
                                <div className="career-action mt-5">


                                    {/* APPLY NOW BUTTON */}
                                    {job.available && (

                                        <button
                                            type="button"
                                            className="apply-btn"
                                            onClick={() => {

                                                setFormStatus({
                                                    type: "",
                                                    message: ""
                                                });

                                                setShowPopup(true);

                                            }}
                                            data-aos="fade-up"
                                            data-aos-delay="900"
                                        >
                                            Apply Now
                                        </button>

                                    )}


                                    {/* BACK TO CAREERS */}
                                    <Link
                                        to="/career"
                                        className="back-btn"
                                        data-aos="fade-up"
                                        data-aos-delay="1200"
                                    >
                                        <FaArrowLeft />
                                        Back To Careers
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            {/* APPLY POPUP */}
            {showPopup && job.available && (

                <div className="job-popup-overlay">

                    <div className="job-popup-box">


                        {/* CLOSE BUTTON */}
                        <button
                            type="button"
                            className="popup-close-btn"
                            onClick={handleClosePopup}
                            disabled={isSubmitting}
                            aria-label="Close application form"
                        >
                            <FaTimes />
                        </button>



                        {/* HEADING */}
                        <span className="popup-tag">
                            Apply For Position
                        </span>


                        <h2 className="popup-heading">
                            {job.title}
                        </h2>


                        <p className="popup-subheading">
                            Complete the application form below
                            to apply for this position.
                        </p>



                        {/* APPLICATION FORM */}
                        <form
                            className="popup-form"
                            ref={formRef}
                            onSubmit={handleApplicationSubmit}
                        >

                            <div className="row g-4">


                                {/* JOB TITLE */}
                                <div className="col-12">

                                    <label htmlFor="application-jobtitle">
                                        Job Position
                                    </label>

                                    <input
                                        id="application-jobtitle"
                                        type="text"
                                        value={job.title}
                                        readOnly
                                        name="jobtitle"
                                    />

                                </div>



                                {/* NAME */}
                                <div className="col-md-6">

                                    <label htmlFor="application-name">
                                        Full Name
                                    </label>

                                    <input
                                        id="application-name"
                                        type="text"
                                        placeholder="Enter your name"
                                        name="name"
                                        required
                                        minLength="2"
                                        maxLength="100"
                                        autoComplete="name"
                                    />

                                </div>



                                {/* EMAIL */}
                                <div className="col-md-6">

                                    <label htmlFor="application-email">
                                        Email Address
                                    </label>

                                    <input
                                        id="application-email"
                                        type="email"
                                        placeholder="Enter your email"
                                        name="email"
                                        required
                                        autoComplete="email"
                                    />

                                </div>



                                {/* PHONE */}
                                <div className="col-md-6">

                                    <label htmlFor="application-phone">
                                        Phone Number
                                    </label>

                                    <input
                                        id="application-phone"
                                        type="tel"
                                        placeholder="Enter phone number"
                                        name="phone"
                                        required
                                        autoComplete="tel"
                                    />

                                </div>



                                {/* EXPERIENCE */}
                                <div className="col-md-6">

                                    <label htmlFor="application-experience">
                                        Experience
                                    </label>

                                    <input
                                        id="application-experience"
                                        type="text"
                                        placeholder="Years of experience"
                                        name="experience"
                                        required
                                    />

                                </div>



                                {/* ADDRESS */}
                                <div className="col-md-12">

                                    <label htmlFor="application-address">
                                        Your Current Address
                                    </label>

                                    <input
                                        id="application-address"
                                        type="text"
                                        placeholder="Current Address"
                                        name="address"
                                        required
                                        autoComplete="street-address"
                                    />

                                </div>



                                {/* MESSAGE */}
                                <div className="col-12">

                                    <label htmlFor="application-message">
                                        Message
                                    </label>

                                    <textarea
                                        id="application-message"
                                        rows="5"
                                        placeholder="Write your message..."
                                        name="message"
                                        required
                                    ></textarea>

                                </div>



                                {/* RESUME UPLOAD - TEMPORARILY DISABLED */}

                                {/*
                                <div className="col-12">

                                    <label>
                                        Upload Resume
                                    </label>

                                    <input
                                        type="file"
                                        className="file-input"
                                        accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                                        name="resume"
                                    />

                                    <small className="file-note">
                                        Allowed files:
                                        JPG, PNG, PDF, DOC, DOCX
                                    </small>

                                </div>
                                */}



                                {/* PORTFOLIO LINK */}
                                <div className="col-12">

                                    <label htmlFor="application-portfoliourl">
                                        Resume/Portfolio Link{" "}
                                        <small style={{ color: "red" }}>
                                            (optional)
                                        </small>
                                    </label>

                                    <input
                                        id="application-portfoliourl"
                                        type="url"
                                        placeholder="https://yourportfolio.com"
                                        name="portfoliourl"
                                    />

                                </div>



                                {/* SUBMIT BUTTON */}
                                <div className="col-12">


                                    {/* FORM STATUS */}
                                    {formStatus.message && (

                                        <div
                                            className={`application-message ${formStatus.type}`}
                                            role="status"
                                            aria-live="polite"
                                        >
                                            {formStatus.message}
                                        </div>

                                    )}



                                    {/* SUBMIT */}
                                    <button
                                        type="submit"
                                        className="submit-job-btn"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting
                                            ? "Submitting Application..."
                                            : "Submit Application"
                                        }
                                    </button>

                                </div>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </>

    );

};

export default CareerDetailsPage;
