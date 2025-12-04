'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    // You can verify the session with Stripe here if needed
    if (sessionId) {
      console.log('Payment successful for session:', sessionId);
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-secondary-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        
        <h1 className="text-3xl font-bold text-secondary-900 mb-4">
          Payment Successful!
        </h1>
        
        <p className="text-secondary-600 mb-8">
          Thank you for subscribing to AgDataHub. Your account has been upgraded successfully.
        </p>
        
        <div className="space-y-3">
          <Link
            href="/dashboard"
            className="block w-full py-3 px-6 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition"
          >
            Go to Dashboard
          </Link>
          
          <Link
            href="/"
            className="block w-full py-3 px-6 bg-secondary-100 hover:bg-secondary-200 text-secondary-900 font-semibold rounded-lg transition"
          >
            Back to Home
          </Link>
        </div>
        
        <p className="text-sm text-secondary-500 mt-6">
          A confirmation email has been sent to your inbox.
        </p>
      </div>
    </div>
  );
}
