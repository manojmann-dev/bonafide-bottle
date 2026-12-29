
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

        if (isSubmitting) return;

        const form = formRef.current;

        if (!form) return;


        /*
        ==========================================
        RESUME FILE VALIDATION - TEMPORARILY DISABLED
        ==========================================

        const resume = form.elements.resume.files[0];

        if (resume) {

            const allowedExtensions =
                /\.(pdf|doc|docx|jpg|jpeg|png)$/i;

            if (!allowedExtensions.test(resume.name)) {

                setFormStatus({
                    type: "error",
                    message: "Please upload a PDF, DOC, DOCX, JPG or PNG file."
                });

                return;
            }

            if (resume.size > 5 * 1024 * 1024) {

                setFormStatus({
                    type: "error",
                    message: "Resume must be smaller than 5 MB."
                });

                return;
            }
        }

        ==========================================
        */


        setIsSubmitting(true);

        setFormStatus({
            type: "",
            message: ""
        });


        try {

            const serviceId =
                import.meta.env.VITE_EMAILJS_SERVICE_ID;

            const templateId =
                import.meta.env.VITE_EMAILJS_CAREER_TEMPLATE_ID;

            const publicKey =
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY;


            if (!serviceId || !templateId || !publicKey) {

                throw new Error("EmailJS configuration is missing.");

            }


            await emailjs.sendForm(

                serviceId,
                templateId,
                form,
                { publicKey }

            );


            setFormStatus({

                type: "success",

                message: "Your job application has been submitted successfully!"

            });


            form.reset();


        } catch (error) {

            console.error("Career application error:", error);

            setFormStatus({

                type: "error",

                message: "Unable to submit your application. Please try again."

            });


        } finally {

            setIsSubmitting(false);

        }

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


                                    {/* OLD APPLY BUTTON - DISABLED */}

                                    {/*
                                    <button
                                        className="apply-btn"
                                        onClick={() => setShowPopup(true)}
                                        data-aos="fade-up"
                                        data-aos-delay="900"
                                    >
                                        Apply Now
                                    </button>
                                    */}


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
            {showPopup && (

                <div className="job-popup-overlay">

                    <div className="job-popup-box">


                        {/* CLOSE BUTTON */}
                        <button
                            type="button"
                            className="popup-close-btn"
                            onClick={() => {

                                setShowPopup(false);

                                setFormStatus({
                                    type: "",
                                    message: ""
                                });

                            }}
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

                                    <label>

                                        Job Position

                                    </label>


                                    <input
                                        type="text"
                                        value={job.title}
                                        readOnly
                                        name="jobtitle"
                                    />

                                </div>



                                {/* NAME */}
                                <div className="col-md-6">

                                    <label>

                                        Full Name

                                    </label>


                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        name="name"
                                        required
                                        minLength="2"
                                        maxLength="100"
                                    />

                                </div>



                                {/* EMAIL */}
                                <div className="col-md-6">

                                    <label>

                                        Email Address

                                    </label>


                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        name="email"
                                        required
                                    />

                                </div>



                                {/* PHONE */}
                                <div className="col-md-6">

                                    <label>

                                        Phone Number

                                    </label>


                                    <input
                                        type="tel"
                                        placeholder="Enter phone number"
                                        name="phone"
                                        required
                                    />

                                </div>



                                {/* EXPERIENCE */}
                                <div className="col-md-6">

                                    <label>

                                        Experience

                                    </label>


                                    <input
                                        type="text"
                                        placeholder="Years of experience"
                                        name="experience"
                                        required
                                    />

                                </div>



                                {/* ADDRESS */}
                                <div className="col-md-12">

                                    <label>

                                        Your Current Address

                                    </label>


                                    <input
                                        type="text"
                                        placeholder="Current Address"
                                        name="address"
                                        required
                                    />

                                </div>



                                {/* MESSAGE */}
                                <div className="col-12">

                                    <label>

                                        Message

                                    </label>


                                    <textarea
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

                                    <label>

                                        Resume/Portfolio Link

                                        <small style={{ color: "red" }}>

                                            (optional)

                                        </small>

                                    </label>


                                    <input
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
