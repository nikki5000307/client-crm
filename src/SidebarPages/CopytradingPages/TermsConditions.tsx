"use client";

import { ArrowLeft } from "lucide-react";

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-100 to-indigo-200 py-10 px-6 flex flex-col items-center">
      <div className="max-w-4xl w-full bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-8 space-y-8">
        {/* Title Section */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-indigo-700">
            Terms and Conditions
          </h1>
          <h2 className="text-xl font-semibold text-gray-700">
            TEST Copy Trading Service Agreement
          </h2>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg shadow-sm">
          <p className="text-yellow-700 font-medium">Important Notice</p>
          <p className="text-gray-600 mt-1">
            Please read these terms carefully before using the TEST Copy
            service. By clicking <strong>"Start Copying"</strong>, you agree to
            these terms and conditions.
          </p>
        </div>

        {/* Content Section */}
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              Service Overview
            </h3>
            <p className="mt-2">
              TEST Copy (hereinafter referred to as the "Service") is a service
              that allows traders (hereinafter referred to as "Copiers") to copy
              trades from other traders (hereinafter referred to as "Masters").
              This service is activated by clicking the "Start Copying" button.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              1. Requirements for Copiers
            </h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Registration and login as a customer on the TEST website</li>
              <li>Depositing funds into the wallet</li>
              <li>Starting the copying process</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              2. Copier Rights
            </h3>
            <p className="mt-2">The copier is entitled to the following:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                Copy any number of masters (subscriptions listed in copy area)
              </li>
              <li>Manually close copied trades anytime</li>
              <li>Terminate a Master's subscription via "Stop Copying"</li>
              <li>Specify copy share size per Master</li>
              <li>Add support funds to protect against market fluctuations</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              3. Process for Opening Copied Trades
            </h3>
            <p className="mt-2">
              Orders are copied from the Master to the Copier in real-time.
              Execution prices may differ based on market conditions and the
              number of copiers following a Master. Stop-loss and take-profit
              orders are also copied.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              4. Trading Restrictions
            </h3>
            <p className="mt-2">
              The minimum trade size is 0.01 lot, and the maximum is 100 lots.
              Orders are rounded to the nearest 0.01 lot.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              8. Commission Structure
            </h3>
            <p className="mt-2">
              Masters may charge commissions ranging from 0% to 50% of Copier
              profits. Commissions are paid weekly.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              13. Service Fee
            </h3>
            <p className="mt-2">
              Copier service fee is included as a spread surcharge of 0.2 pips.
              Master Traders pay 12% of the commissions they receive.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              14. Copy Trading Bonus
            </h3>
            <p className="mt-2">
              A 50% bonus is provided on funds invested when starting to copy a
              Master. The bonus cannot be withdrawn or reused once lost.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-indigo-600">
              15. Free Trial
            </h3>
            <p className="mt-2">
              Master Traders can offer free trials. Once expired, normal fees
              apply to the Copier subscription.
            </p>
          </section>

          {/* Risk Warning */}
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg shadow-sm">
            <h3 className="text-red-700 font-semibold">Risk Warning</h3>
            <p className="text-gray-700 mt-1">
              Copy trading involves significant risk. Past performance is not
              indicative of future results. Consider your objectives,
              experience, and risk appetite carefully before engaging in copy
              trading.
            </p>
          </div>

          {/* Contact & Support */}
          <section className="pt-4 border-t">
            <h3 className="text-xl font-semibold text-indigo-600">
              Contact & Support
            </h3>
            <p className="mt-2">
              For questions, please contact our support team. TEST reserves the
              right to update these Terms and Conditions without prior notice.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-10">
          <p className="text-sm text-gray-500">
            Last updated: September 10, 2025
          </p>
          <button className="flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transition">
            <ArrowLeft className="w-4 h-4" /> Back to the Masters
          </button>
        </div>
      </div>
    </div>
  );
}
