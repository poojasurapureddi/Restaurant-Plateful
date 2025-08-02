"use client";
import React, { useState } from "react";
import { CreditCard, QrCode } from "lucide-react";
import Link from "next/link";

export default function BillingForm() {
    const [formData, setFormData] = useState({
        firstName: "",
        email: "",
        address: "",
        phoneno: "",
        cardNumber: "",
        expiryMonth: "",
        expiryYear: "",
        securityCode: "",
        paymentMethod: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!formData.firstName.trim()) newErrors.firstName = "Full name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Invalid email";
        if (!formData.address.trim()) newErrors.address = "Address is required";
        if (!formData.phoneno.trim()) newErrors.phoneno = "Phone number is required";
        else if (!/^\d{10}$/.test(formData.phoneno)) newErrors.phoneno = "Invalid phone number";
        if (!formData.paymentMethod) newErrors.paymentMethod = "Please select a payment method";

        if (formData.paymentMethod === "credit-card") {
            if (!formData.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
            if (!formData.expiryMonth) newErrors.expiryMonth = "Expiry month required";
            if (!formData.expiryYear) newErrors.expiryYear = "Expiry year required";
            if (!formData.securityCode.trim()) newErrors.securityCode = "CVV is required";
        }

        return newErrors;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
        } else {
            setSubmitted(true);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="min-h-screen bg-gradient-to-br from-indigo-400 via-white to-pink-400 py-12 px-4">
            <div className="max-w-2xl mx-auto mt-10 bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 ring-1 ring-gray-200 transition-all duration-300 hover:shadow-blue-200">
                <div className="space-y-8">
                    <h2 className="text-3xl font-bold  text-gray-800 text-center">Billing Details</h2>

                    <div className="space-y-4">
                        {[
                            { label: "Full Name", name: "firstName", type: "text" },
                            { label: "Email", name: "email", type: "email" },
                            { label: "Address", name: "address", type: "text" },
                            { label: "Phone No", name: "phoneno", type: "text" },
                        ].map(({ label, name, type }) => (
                            <div key={name}>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                                <input
                                    type={type}
                                    name={name}
                                    value={formData[name as keyof typeof formData]}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border ${errors[name] ? "border-red-500" : "border-gray-300"
                                        } rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none`}/>
                                {errors[name] && <p className="text-red-600 text-sm mt-1">{errors[name]}</p>}
                            </div>
                        ))}
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Payment Method</h2>
                        {[
                            { value: "credit-card", label: "Credit Card", icon: <CreditCard className="w-5 h-5 text-gray-600" /> },
                            { value: "paypal", label: "Bhim UPI" },
                            { value: "cod", label: "Cash on Delivery" },
                            { value: "scanner", label: "QR Code Scanner", icon: <QrCode className="w-5 h-5 text-gray-600" /> },
                        ].map(({ value, label, icon }) => (
                            <div
                                key={value}
                                className={`p-4 border ${formData.paymentMethod === value
                                        ? "border-indigo-500 bg-indigo-50"
                                        : "border-gray-300"
                                    } rounded-xl mb-3 flex items-center justify-between`}
                            >
                                <label className="flex items-center w-full cursor-pointer">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value={value}
                                        checked={formData.paymentMethod === value}
                                        onChange={handleInputChange}
                                        className="mr-2"
                                    />
                                    <span className="text-sm font-medium text-gray-800 flex items-center gap-2">
                                        {label} {icon}
                                    </span>
                                </label>
                            </div>
                        ))}

                        {errors.paymentMethod && (
                            <p className="text-red-600 text-sm mt-1">{errors.paymentMethod}</p>
                        )}
                    </div>

                    {formData.paymentMethod === "credit-card" && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleInputChange}
                                    placeholder="1234 5678 9012 3456"
                                    className={`w-full px-4 py-3 border ${errors.cardNumber ? "border-red-500" : "border-gray-300"
                                        } rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none`}
                                />
                                {errors.cardNumber && <p className="text-red-600 text-sm mt-1">{errors.cardNumber}</p>}
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <select
                                    name="expiryMonth"
                                    value={formData.expiryMonth}
                                    onChange={handleInputChange}
                                    className={`col-span-1 px-3 py-2 border ${errors.expiryMonth ? "border-red-500" : "border-gray-300"
                                        } rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none`}
                                >
                                    <option value="">MM</option>
                                    {[...Array(12)].map((_, i) => {
                                        const month = String(i + 1).padStart(2, "0");
                                        return <option key={month} value={month}>{month}</option>;
                                    })}
                                </select>

                                <select
                                    name="expiryYear"
                                    value={formData.expiryYear}
                                    onChange={handleInputChange}
                                    className={`col-span-1 px-3 py-2 border ${errors.expiryYear ? "border-red-500" : "border-gray-300"
                                        } rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none`}
                                >
                                    <option value="">YYYY</option>
                                    {[2024, 2025, 2026, 2027, 2028].map((year) => (
                                        <option key={year} value={year}>{year}</option>
                                    ))}
                                </select>

                                <input
                                    type="text"
                                    name="securityCode"
                                    value={formData.securityCode}
                                    onChange={handleInputChange}
                                    placeholder="CVV"
                                    maxLength={4}
                                    className={`col-span-1 px-4 py-2 border ${errors.securityCode ? "border-red-500" : "border-gray-300"
                                        } rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none`}
                                />
                            </div>

                            {(errors.expiryMonth || errors.expiryYear || errors.securityCode) && (
                                <div className="text-red-600 text-sm">
                                    {errors.expiryMonth && <p>{errors.expiryMonth}</p>}
                                    {errors.expiryYear && <p>{errors.expiryYear}</p>}
                                    {errors.securityCode && <p>{errors.securityCode}</p>}
                                </div>
                            )}
                        </div>
                    )}

                    {formData.paymentMethod === "scanner" && (
                        <div className="flex flex-col items-center space-y-2">
                            <p className="text-sm text-gray-700">Scan the QR Code to complete payment</p>
                            <img
                                // src="/Scanner.png"
                                alt="QR Code Scanner"
                                className="w-40 h-40 object-contain border border-gray-300 rounded-lg" />
                        </div>
                    )}

                    <p className="text-xs text-gray-600 text-center mt-6">
                        By clicking this button, you agree to the Terms and Conditions
                    </p>

                    <div className="flex flex-col gap-3">
                        <button
                            type="submit"
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition duration-200">
                            Place Order
                        </button>

                        <Link href="/products">
                            <button
                                type="button"
                                className="w-full bg-gray-200 hover:bg-gray-300 text-black font-semibold py-3 rounded-xl transition duration-200">
                                Explore Our Dishes
                            </button>
                        </Link>
                    </div>

                    {submitted && (
                        <p className="text-green-600 text-center font-medium mt-4">Your order has been placed!</p>
                    )}
                </div>
            </div>
        </form>
    );
}
