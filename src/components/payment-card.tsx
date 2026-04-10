import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useState } from 'react';
import { X, CreditCard } from 'lucide-react';

type Props = {
    clientSecret: string;
    onClose: () => void;
    onSuccess: () => void;
};

const PaymentCardForm = ({ clientSecret, onClose, onSuccess }: Props) => {
    const stripe = useStripe();
    const elements = useElements();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handlePay = async () => {
        if (!stripe || !elements) return;

        setLoading(true);
        setError(null);

        const card = elements.getElement(CardElement);

        if (!card) {
            setError('Card input not found');
            setLoading(false);
            return;
        }

        const result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card,
            },
        });

        setLoading(false);

        if (result.error) {
            setError(result.error.message || 'Payment failed');
        } else if (result.paymentIntent?.status === 'succeeded') {
            onSuccess();
        }
    };

    return (
        <div className="fixed inset-0 z-[300] pointer-events-auto">
            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-0" onClick={onClose} />

            {/* MODAL */}
            <div className="absolute inset-0 flex items-center justify-center p-4 z-10">
                <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-2xl border border-gray-100 space-y-6 relative z-20">
                    {/* HEADER */}
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <CreditCard className="text-[#80af33]" />
                            <h2 className="text-2xl font-black">Card Payment</h2>
                        </div>
                        <button onClick={onClose}>
                            <X />
                        </button>
                    </div>

                    {/* CARD PREVIEW */}
                    <div className="bg-gradient-to-br from-[#80af33] to-green-600 text-white rounded-3xl p-6 shadow-xl">
                        <p className="text-xs opacity-80 mb-6">Bank Card</p>
                        <p className="text-lg tracking-widest font-bold mb-6">•••• •••• •••• ••••</p>
                        <div className="flex justify-between text-sm">
                            <span>Card Holder</span>
                            <span>MM/YY</span>
                        </div>
                    </div>

                    {/* CARD INPUT */}
                    <div className="space-y-3">
                        <label className="text-sm font-bold text-gray-500">Card details</label>

                        {/* FIX CORE: z-index + relative */}
                        <div className="p-4 border rounded-2xl focus-within:border-[#80af33] transition-all relative z-30 bg-white">
                            <CardElement
                                options={{
                                    style: {
                                        base: {
                                            fontSize: '16px',
                                            color: '#121212',
                                            '::placeholder': {
                                                color: '#9CA3AF',
                                            },
                                        },
                                        invalid: {
                                            color: '#ef4444',
                                        },
                                    },
                                }}
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
                    </div>

                    {/* BUTTON */}
                    <button
                        onClick={handlePay}
                        disabled={!stripe || !elements || loading}
                        className="w-full py-5 bg-[#80af33] text-white font-black rounded-3xl shadow-lg disabled:opacity-50 transition-all"
                    >
                        {loading ? 'Processing...' : 'PAY NOW'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaymentCardForm;
