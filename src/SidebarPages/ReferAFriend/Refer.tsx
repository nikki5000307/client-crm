"use client";

import { useState } from "react";
import {
  Copy,
  CheckCircle,
  Share2,
  Facebook,
  Twitter,
  MessageCircle,
} from "lucide-react";

export default function ReferAFriend() {
  const [copied, setCopied] = useState(false);

  const referralLink = "https://testcrmup.vercel.app/signup/8FC88C";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-gradient-to-br from-sky-100 via-white to-sky-200 min-h-screen flex flex-col md:flex-row items-start justify-center gap-12 p-10 rounded-2xl">
      {/* Left side - Illustration & Steps */}
      <div className="flex-1 flex flex-col items-center gap-10">
        {/* Illustration */}
        <img
          src="../src/assets/refer-illustration.png"
          alt="Refer a Friend"
          className="max-w-sm w-full drop-shadow-lg"
        />

        {/* Steps Section (horizontal cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center">
            <h2 className="text-3xl font-bold text-blue-700">1</h2>
            <h3 className="mt-2 font-semibold text-gray-800">
              Share Your Link
            </h3>
            <p className="text-gray-600 mt-1 text-sm">
              Copy your unique referral link and share it with friends.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center">
            <h2 className="text-3xl font-bold text-blue-700">2</h2>
            <h3 className="mt-2 font-semibold text-gray-800">
              Friend Signs Up
            </h3>
            <p className="text-gray-600 mt-1 text-sm">
              They get 10% off their first deposit using your link.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center">
            <h2 className="text-3xl font-bold text-blue-700">3</h2>
            <h3 className="mt-2 font-semibold text-gray-800">
              You Get Rewarded
            </h3>
            <p className="text-gray-600 mt-1 text-sm">
              You’ll receive $10 USD credited to your account.
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Content */}
      <div className="flex-1 space-y-10">
        {/* Title & Subtitle */}
        <div className="text-center md:text-left space-y-3">
          <h1 className="text-4xl font-extrabold text-blue-700 leading-tight">
            GIVE 10%, GET $10 USD
            <br /> REFER A FRIEND
          </h1>
          <p className="text-gray-600 max-w-lg">
            Give your friends <span className="font-medium">10% off</span>, and
            earn <span className="font-medium">$10 USD</span> when they buy.
            Sharing = more happy people!
          </p>
        </div>

        {/* Referral Link */}
        <div className="bg-white shadow-md rounded-xl p-6 space-y-4 border border-gray-100">
          <label className="block text-sm font-medium text-gray-700">
            Copy the referral link:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={referralLink}
              readOnly
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 text-sm text-gray-700 cursor-not-allowed"
            />
            <button
              onClick={copyToClipboard}
              className="p-2 rounded-lg bg-indigo-100 hover:bg-indigo-200 transition"
            >
              {copied ? (
                <CheckCircle className="text-green-500" />
              ) : (
                <Copy className="text-blue-600" />
              )}
            </button>
            <button className="p-2 rounded-lg bg-green-100 hover:bg-green-200 transition">
              <Share2 className="text-green-600" />
            </button>
          </div>

          {/* Social Share */}
          <div className="flex items-center gap-4 mt-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(referralLink)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition"
            >
              <MessageCircle className="text-green-600" />
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                referralLink
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition"
            >
              <Facebook className="text-blue-600" />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                referralLink
              )}&text=Join%20me%20and%20earn%20rewards!`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-sky-100 hover:bg-sky-200 transition"
            >
              <Twitter className="text-sky-600" />
            </a>
          </div>
        </div>

        {/* Referral History */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-md rounded-2xl p-6 text-center space-y-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">
            Your Referral History
          </h2>
          <p className="text-gray-600 text-sm">
            You haven’t referred anyone yet. Start sharing your link today!
          </p>
          <a
            href={referralLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow"
          >
            Share Your Link
          </a>
        </div>
      </div>
    </div>
  );
}
