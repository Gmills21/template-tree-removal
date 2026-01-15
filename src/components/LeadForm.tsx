'use client';

import { useState } from 'react';
import { submitLead } from '../app/actions';

interface LeadFormProps {
    offerText: string;
    slug: string;
}

export default function LeadForm({ offerText, slug }: LeadFormProps) {
    const [submitted, setSubmitted] = useState(false);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        // Inject slug into formData
        formData.append('slug', slug);

        try {
            // Pass null as prevState
            const result = await submitLead(null, formData);
            if (result.success) {
                setSubmitted(true);
                setMessage(result.message || "Success! We will call you shortly.");
            } else {
                alert(result.message || "Something went wrong. Please try again.");
            }
        } catch (e) {
            console.error(e);
            alert("Connection error. Please call us.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg mx-auto"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="bg-orange-600 text-white font-bold py-3 px-4 rounded-xl mb-6 text-lg">
                {offerText}
            </div>

            {submitted ? (
                <div className="text-center py-8">
                    <h3 className="text-2xl font-bold text-green-600 mb-2">Success!</h3>
                    <p className="text-lg text-gray-700 font-medium">{message}</p>
                    <p className="text-sm text-gray-500 mt-4">Expect a call from our team momentarily.</p>
                </div>
            ) : (
                <form action={handleSubmit}>
                    <input
                        name="phone"
                        type="tel"
                        placeholder="Enter Your Phone Number"
                        className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl mb-4 text-lg font-semibold focus:border-orange-600 focus:outline-none"
                        required
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all shadow-lg flex justify-center items-center"
                    >
                        {isLoading ? 'Processing...' : 'Claim Your Offer Now'}
                    </button>
                </form>
            )}

            {!submitted && (
                <p className="text-sm text-gray-600 mt-4 font-semibold">
                    No obligation. Response within 5 minutes.
                </p>
            )}
        </div>
    );
}
