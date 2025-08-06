"use client";
import React, { useState, useCallback } from 'react';
import { FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt, FaGlobe, FaComment } from 'react-icons/fa';
import contactUsImage from '../../../assets/contact-us.webp';
import Image from 'next/image';
import SectionTitle from '@/components/global/SectionTitle';
import { useRouter } from 'next/navigation';
import { usePostContact } from '@/services/contact/contact.hook';
import { jsonToFormData } from '@/utils/commonFunction';

// Define interfaces
interface FormData {
    firstName: string;
    lastName: string;
    mobile: string;
    email: string;
    street: string;
    city: string;
    pincode: string;
    state: string;
    country: string;
    enquiry: string;
}

interface Errors {
    firstName?: string;
    lastName?: string;
    mobile?: string;
    email?: string;
    street?: string;
    city?: string;
    pincode?: string;
    state?: string;
    country?: string;
    enquiry?: string;
}

const ContactForm: React.FC = () => {
    const router = useRouter();
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        mobile: '',
        email: '',
        street: '',
        city: '',
        pincode: '',
        state: '',
        country: '',
        enquiry: ''
    });
    const [errors, setErrors] = useState<Errors>({});
    const [submitError, setSubmitError] = useState<string | null>(null);
    const { mutate: createContact,isPending:isLoading } = usePostContact();

    // Validation function
    const validateForm = useCallback((): Errors => {
        const newErrors: Errors = {};

        // Required fields
        if (!formData.firstName.trim()) newErrors.firstName = 'First Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        if (!formData.enquiry.trim()) newErrors.enquiry = 'Enquiry message is required';

        // Format validations
        if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (formData.mobile && !/^\+?[\d\s-]{10,}$/.test(formData.mobile)) {
            newErrors.mobile = 'Please enter a valid phone number';
        }
        if (formData.pincode && !/^\d{5,}$/.test(formData.pincode)) {
            newErrors.pincode = 'Please enter a valid postal code';
        }

        // Length validations
        if (formData.firstName.length > 50) newErrors.firstName = 'First Name cannot exceed 50 characters';
        if (formData.lastName && formData.lastName.length > 50) newErrors.lastName = 'Last Name cannot exceed 50 characters';
        if (formData.enquiry.length > 1000) newErrors.enquiry = 'Enquiry cannot exceed 1000 characters';
        if (formData.street && formData.street.length > 100) newErrors.street = 'Street address cannot exceed 100 characters';
        if (formData.city && formData.city.length > 50) newErrors.city = 'City cannot exceed 50 characters';
        if (formData.state && formData.state.length > 50) newErrors.state = 'State cannot exceed 50 characters';
        if (formData.country && formData.country.length > 50) newErrors.country = 'Country cannot exceed 50 characters';

        return newErrors;
    }, [formData]);

    // Handle input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Clear specific error when user starts typing
        if (errors[name as keyof Errors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    // Handle form submission
    const handleSubmit = async () => {
        const validationErrors = validateForm();
        
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setSubmitError(null);

        try {
            const formDataFormat = jsonToFormData(formData);
            await createContact(formDataFormat, {
                onSuccess: () => {
                    setFormData({
                        firstName: '',
                        lastName: '',
                        mobile: '',
                        email: '',
                        street: '',
                        city: '',
                        pincode: '',
                        state: '',
                        country: '',
                        enquiry: ''
                    });
                    router.push('/thank-you');
                },
                onError: (error: any) => {
                    setSubmitError(error.message || 'Failed to submit form. Please try again.');
                }
            });
        } catch (error) {
            setSubmitError('An unexpected error occurred. Please try again.');
        } finally {
            
        }
    };

    return (
        <div className="min-h-[90dvh] flex items-center justify-center bg-background py-10 px-2">
            <div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
                {/* Left Side: Image */}
                <div className="w-full md:w-1/2">
                    <Image
                        src={contactUsImage}
                        alt="Contact Us"
                        className="w-full h-full object-contain"
                        priority
                    />
                </div>

                {/* Right Side: Contact Form */}
                <div className="w-full md:w-1/2 p-8">
                    <SectionTitle title='Contact Us' />
                    
                    {submitError && (
                        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                            {submitError}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1">First Name <span className="text-red-500">*</span></label>
                            <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                                <FaUser className="text-gray-400 ml-3" />
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full p-3 border-none rounded-lg focus:outline-none"
                                    placeholder="John"
                                    disabled={isLoading}
                                    required
                                />
                            </div>
                            {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                        </div>

                        <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1">Last Name</label>
                            <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                                <FaUser className="text-gray-400 ml-3" />
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full p-3 border-none rounded-lg focus:outline-none"
                                    placeholder="Doe"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1">Mobile No</label>
                            <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                                <FaPhone className="text-gray-400 ml-3" />
                                <input
                                    type="tel"
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    className="w-full p-3 border-none rounded-lg focus:outline-none"
                                    placeholder="+1 234 567 890"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
                        </div>

                        <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1">Email <span className="text-red-500">*</span></label>
                            <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                                <FaEnvelope className="text-gray-400 ml-3" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-3 border-none rounded-lg focus:outline-none"
                                    placeholder="john.doe@example.com"
                                    disabled={isLoading}
                                    required
                                />
                            </div>
                            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="block text-gray-700 font-medium mb-1">Street Address</label>
                        <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                            <FaMapMarkerAlt className="text-gray-400 ml-3" />
                            <input
                                type="text"
                                name="street"
                                value={formData.street}
                                onChange={handleChange}
                                className="w-full p-3 border-none rounded-lg focus:outline-none"
                                placeholder="123 Main St"
                                disabled={isLoading}
                            />
                        </div>
                        {errors.street && <p className="text-red-500 text-sm mt-1">{errors.street}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1">City</label>
                            <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                                <FaMapMarkerAlt className="text-gray-400 ml-3" />
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full p-3 border-none rounded-lg focus:outline-none"
                                    placeholder="New York"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                        </div>

                        <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1">Pin Code</label>
                            <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                                <FaMapMarkerAlt className="text-gray-400 ml-3" />
                                <input
                                    type="text"
                                    name="pincode"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    className="w-full p-3 border-none rounded-lg focus:outline-none"
                                    placeholder="10001"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1">State</label>
                            <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                                <FaMapMarkerAlt className="text-gray-400 ml-3" />
                                <input
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className="w-full p-3 border-none rounded-lg focus:outline-none"
                                    placeholder="NY"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                        </div>

                        <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1">Country</label>
                            <div className="flex items-center border rounded-lg focus-within:ring-2 text-accent">
                                <FaGlobe className="text-gray-400 ml-3" />
                                <input
                                    type="text"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className="w-full p-3 border-none rounded-lg focus:outline-none"
                                    placeholder="USA"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="block text-gray-700 font-medium mb-1">Enquiry For <span className="text-red-500">*</span></label>
                        <div className="flex items-start border rounded-lg focus-within:ring-2 text-accent">
                            <FaComment className="text-gray-400 ml-3 mt-3" />
                            <textarea
                                name="enquiry"
                                value={formData.enquiry}
                                onChange={handleChange}
                                className="w-full p-3 border-none rounded-lg focus:outline-none"
                                rows={4}
                                placeholder="Your message..."
                                disabled={isLoading}
                                required
                            />
                        </div>
                        {errors.enquiry && <p className="text-red-500 text-sm mt-1">{errors.enquiry}</p>}
                    </div>

                    <button
                        onClick={handleSubmit}
                        className={`w-full mt-6 py-3 rounded-lg text-white transition duration-300 ${
                            isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-accent'
                        }`}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <div className="flex items-center justify-center">
                                <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Submitting...
                            </div>
                        ) : (
                            'Submit'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;