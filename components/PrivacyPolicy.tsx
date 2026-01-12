
import React from 'react';
import { ArrowLeft, Shield, Lock, Eye, FileText, Mail, MapPin } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-[#4b2c85] font-bold mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </button>

      <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-[#4b2c85] p-10 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-amber-400" />
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">Privacy Policy</h1>
            </div>
            <p className="text-blue-100 opacity-90 max-w-2xl font-medium">
              Your trust is important to us. Learn how JuniorMath handles and protects your information.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        </div>

        <div className="p-8 md:p-12 space-y-10 text-slate-700 leading-relaxed">
          <section>
            <p className="text-lg font-bold text-slate-800 mb-6">
              This website is intended for parents, tutors, teachers and other adults to find, download and print quality learning materials for their children or students.
            </p>
            <p className="mb-4">
              We do not have any online activities for children, and our web pages are not directed at children. Children cannot create accounts or log in to our website. We do not collect data from, or about, children in any way.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#4b2c85] flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Children's Online Privacy Protection Act Compliance
            </h2>
            <p>
              We are in compliance with the requirements of COPPA (Children's Online Privacy Protection Act) as we do not collect information from anyone under 13 years of age. Our website is directed at adults.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#4b2c85] flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Personal Information Collection & Use
            </h2>
            <p>
              We collect information from site users when they complete and submit a form on our website, including when they create an account, purchase a workbook, subscribe to our newsletter, download our free ebook, enter a contest, respond to a survey or use our contact forms.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#4b2c85] flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Cookies
            </h2>
            <p>
              We use cookies to enable us to track usage of our website, to remember and process items in shopping carts, to log users into member only parts of the website and to help us track and save user preferences for future visits. Cookies are not used to gather personal information from your computer.
            </p>
            <p>
              We also use cookies in conjunction with Google Analytics and advertising (see "Google Analytics" and "Advertising" below).
            </p>
            <p>
              You can control your browser’s settings regarding cookies through your browser's options. This will allow you to prevent your browser from accepting new cookies, have your browser notify you when you receive a new cookie, or disable cookies altogether. However, if you disable cookies in your browser certain features of our website may not work properly.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#4b2c85]">Google Analytics</h2>
            <p>
              Like tens of millions of other websites, we use Google Analytics to assist us in the capture and analysis of web traffic and usage data. Google Analytics uses browser cookies to collect data. The data we can access from Google Analytics is aggregated and does not include personally identifiable information. We encourage you to view Google's Privacy Policy and this Google Analytics Help Page for additional information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#4b2c85]">Advertising</h2>
            <p>
              We allow advertising by third parties. Once you have clicked on an advertisement and left our site, you should read the privacy policy of the advertiser or sponsor to see how your personal information will be handled. JuniorMath does not monitor and is not responsible for the privacy policy of such websites.
            </p>
            <p>
              We use an advertising server, Google Ad Manager, to manage the display of ads on our site. In conjunction with Google Ad Manager, we use Google Adsense, a program run by Google to deliver advertisements. These programs include the use of cookies.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#4b2c85]">Use of Information</h2>
            <p>We may use the information we collect from you in the following ways:</p>
            <ul className="list-disc pl-6 space-y-2 font-medium text-slate-600">
              <li>To provide our products and services to you;</li>
              <li>To provide support for our products and services;</li>
              <li>For our own internal record keeping;</li>
              <li>To communicate with you;</li>
              <li>To respond to your customer service requests;</li>
              <li>To process your transactions;</li>
              <li>To administer a contest, promotion, survey or other site feature;</li>
              <li>To develop new products or services;</li>
              <li>To send periodic emails regarding the status of or changes to our services;</li>
              <li>For other research, analytical and statistical purposes.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#4b2c85]">Contact Us</h2>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3">
              <p className="flex items-center gap-3 font-bold text-slate-800">
                <Mail className="w-5 h-5 text-blue-500" />
                vkiitg@gmail.com
              </p>
              <p className="flex items-start gap-3 font-medium text-slate-600">
                <MapPin className="w-5 h-5 text-rose-500 mt-1" />
                195/1 juhi lal colony kanpur up india
              </p>
            </div>
          </section>
        </div>

        <div className="bg-slate-50 p-8 text-center text-slate-400 text-xs font-bold border-t border-slate-100">
          LAST UPDATED: OCTOBER 2025 • JUNIORMATH AI
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
