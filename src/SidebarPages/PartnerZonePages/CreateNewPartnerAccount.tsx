"use client";

import { useState } from "react";
import { Copy, CheckCircle, Share2, UserPlus } from "lucide-react";

export default function CreatePartnerAccount() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const affiliateId = "8FC88C";
  const referralLink = `https://testcrmup.vercel.app/signup/${affiliateId}`;

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-10 bg-white p-8 rounded-2xl shadow-md">
      {/* Left side - Illustration */}
      <div className="flex-1 flex justify-center">
        <img
          src="../src/assets/partner-illustration.png"
          alt="Partner Illustration"
          className="max-w-md w-full"
        />
      </div>

      {/* Right side - Form */}
      <div className="flex-1">
        {/* Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <UserPlus className="text-blue-700" />
            Create Partner Account
          </h1>
          <p className="text-gray-600">
            Manage your referral codes and start earning commissions
          </p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Affiliate ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Affiliate ID:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={affiliateId}
                readOnly
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed"
              />
              <button
                onClick={() => copyToClipboard(affiliateId, "id")}
                className="p-2 rounded-lg bg-indigo-100 hover:bg-indigo-200"
              >
                {copiedField === "id" ? (
                  <CheckCircle className="text-green-500" />
                ) : (
                  <Copy className="text-blue-700" />
                )}
              </button>
            </div>
          </div>

          {/* Referral Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Referral Link:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={referralLink}
                readOnly
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed"
              />
              <button
                onClick={() => copyToClipboard(referralLink, "link")}
                className="p-2 rounded-lg bg-indigo-100 hover:bg-indigo-200"
              >
                {copiedField === "link" ? (
                  <CheckCircle className="text-green-500" />
                ) : (
                  <Copy className="text-blue-700" />
                )}
              </button>
              <button className="p-2 rounded-lg bg-green-100 hover:bg-green-200">
                <Share2 className="text-green-600" />
              </button>
            </div>
          </div>

          {/* Account Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Status:
            </label>
            <button className="px-4 py-2 bg-green-100 rounded-lg flex items-center gap-2">
              <CheckCircle className="text-green-600" />
              Active
            </button>
          </div>

          {/* Tip */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-700">
            💡 <strong>Tip:</strong> Share this link with others. When they sign
            up, they’ll automatically be added to your network and you’ll start
            earning commissions from their trades.
          </div>
        </div>
      </div>
    </div>
  );
}
