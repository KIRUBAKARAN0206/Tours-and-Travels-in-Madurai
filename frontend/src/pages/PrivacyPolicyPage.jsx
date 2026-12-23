import React, { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { BUSINESS_INFO } from '../data/constants';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy | Tours and Travels in Madurai';
  }, []);

  const sections = [
    {
      title: '1. Information We Collect',
      body: 'When you submit a cab booking or trip enquiry on Tours and Travels in Madurai, we collect only the necessary details required to dispatch your vehicle: your name, contact phone/WhatsApp number, pickup and drop locations, travel date/time, optional email address, and special trip notes.'
    },
    {
      title: '2. How We Use Your Information',
      body: 'Your information is strictly used to confirm cab availability, calculate transparent fare estimates, assign verified chauffeurs (including Hindi-speaking drivers when requested), coordinate Madurai Airport or hotel pickups, and send your booking summary via WhatsApp or phone.'
    },
    {
      title: '3. Data Sharing & Security',
      body: 'We never sell, rent, or trade your personal contact details with third-party marketers. Trip details are shared solely with our authorized Madurai dispatch desk and your assigned chauffeur for completing your scheduled journey safely.'
    },
    {
      title: '4. WhatsApp & Phone Communication',
      body: `By submitting a booking request, you consent to receive booking confirmation, fare quotation, and driver arrival updates from our 24/7 dispatch number (${BUSINESS_INFO.phone}) via phone call or WhatsApp.`
    },
    {
      title: '5. Contact Us for Privacy Queries',
      body: `For any questions, updates, or deletion requests regarding your booking data, please email us at ${BUSINESS_INFO.email} or call ${BUSINESS_INFO.phone}. Office Address: ${BUSINESS_INFO.address}.`
    }
  ];

  return (
    <div className="bg-ambient-mesh min-h-screen text-slate-800 pb-20">
      <PageBanner
        title="Privacy Policy"
        subtitle="How Tours and Travels in Madurai collects, protects, and uses your cab booking and travel enquiry details."
        badge="Customer Data Protection"
        bgImage="/images/hero/meenakshi_amman_temple.webp"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20" data-no-rv="1">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full w-fit">
            <ShieldCheck className="w-4 h-4" />
            <span>Last Updated: 2026 • Tours and Travels in Madurai</span>
          </div>

          <div className="space-y-6">
            {sections.map((sec) => (
              <div key={sec.title} className="space-y-2 border-b border-slate-100 last:border-b-0 pb-5 last:pb-0">
                <h2 className="text-lg font-black text-slate-900">{sec.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed text-justify">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
