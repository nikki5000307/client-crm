import React, { useState } from "react";

// Fake API response (replace with API call later)
const apiResponse = {
  success: true,
  count: 2,
  data: [
    {
      _id: "686e06bf701567f55dc7f5e9",
      ticketNumber: "T-10008",
      subject: "jjkmnjn",
      description: "ffftyjnb",
      status: "open",
      priority: "medium",
      category: "Other",
      createdBy: {
        firstname: "Test",
        lastname: "Users",
        email: "test@gmail.com",
      },
      messages: ["Hello, please describe your issue in detail."],
      assignedTo: {
        firstname: "Admin",
        lastname: "User",
        email: "admin@gmail.com",
      },
    },
    {
      _id: "684a82cd927bba36ce4ee749",
      ticketNumber: "T-10005",
      subject: "jjkmnjn",
      description: "jnmm,km,",
      status: "open",
      priority: "medium",
      category: "Technical Issue",
      createdBy: {
        firstname: "Test",
        lastname: "Users",
        email: "test@gmail.com",
      },
      messages: ["Please provide more details.", "We are checking this issue."],
      assignedTo: {
        firstname: "Sanat",
        lastname: "Rajput",
        email: "sanatrajput@gmail.com",
      },
    },
  ],
};

const MyEnquiriesPage: React.FC = () => {
  const [enquiries] = useState(apiResponse.data);
  const [activeChat, setActiveChat] = useState<any | null>(null);

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center bg-blue-700  text-transparent bg-clip-text">
        Client Portal
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Section - Submit Enquiry */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-blue-700 mb-2">
            Submit a New Enquiry
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Fill out the form below to submit your enquiry. You will receive a
            ticket number for tracking.
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Brief description of your issue"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                name="category"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-200"
              >
                <option value="Technical Issue">Technical Issue</option>
                <option value="Account">Account</option>
                <option value="Billing">Billing</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                name="description"
                rows={4}
                placeholder="Please provide details about your issue"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Attachment (optional)
              </label>
              <input
                type="file"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-t from-blue-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Submit Enquiry
            </button>
          </form>
        </div>

        {/* Right Section - Chat with Us */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 flex flex-col">
          <h2 className="text-xl font-semibold text-blue-700 mb-4">
            Chat with Us
          </h2>

          {!activeChat ? (
            // Enquiry Cards List
            <div className="overflow-y-auto space-y-3">
              {enquiries.map((enquiry) => (
                <div
                  key={enquiry._id}
                  onClick={() => setActiveChat(enquiry)}
                  className="p-4 rounded-lg cursor-pointer shadow-sm border bg-gray-50 hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-200 hover:text-white transition"
                >
                  <h3 className="font-semibold text-sm">{enquiry.subject}</h3>
                  <p className="text-xs">
                    {enquiry.ticketNumber} - {enquiry.status}
                  </p>
                  <p className="text-[11px] italic">
                    Priority: {enquiry.priority} | Category: {enquiry.category}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            // Chat Window
            <div className="flex flex-col flex-1">
              <div className="flex items-center justify-between border-b pb-2 mb-2">
                <div>
                  <h3 className="font-bold text-lg text-blue-700">
                    {activeChat.subject}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Ticket #{activeChat.ticketNumber} | Status:{" "}
                    {activeChat.status}
                  </p>
                  <p className="text-xs text-gray-400">
                    Assigned To: {activeChat.assignedTo.firstname}{" "}
                    {activeChat.assignedTo.lastname}
                  </p>
                </div>
                <button
                  onClick={() => setActiveChat(null)}
                  className="px-3 py-1 text-sm bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  ← Back
                </button>
              </div>

              <div className="flex-1 overflow-y-auto bg-gray-50 p-3 rounded-lg mb-3">
                {activeChat.messages.map((msg: string, idx: number) => (
                  <div key={idx} className="mb-2">
                    <div className="p-2 bg-gray-200 rounded-lg max-w-xs">
                      {msg}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Admin</p>
                  </div>
                ))}

                <div className="mb-2 text-right">
                  <div className="p-2 bg-blue-500 text-white rounded-lg inline-block max-w-xs">
                    {activeChat.description}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">You</p>
                </div>
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <input
                  type="file"
                  className="p-2 border rounded-lg text-sm flex-1"
                />
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-gradient-to-t from-blue-600 to-white text-white px-4 rounded-lg font-semibold">
                  Send
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyEnquiriesPage;
