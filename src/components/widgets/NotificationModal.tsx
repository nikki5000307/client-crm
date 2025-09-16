"use client";

import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

type Notification = {
  id: string;
  title: string;
  message: string;
  type: string;
  timeAgo: string;
  read: boolean;
};

type Props = {
  open: boolean;
  onClose: () => void;
  notifications?: Notification[];
};

export default function NotificationModal({
  open,
  onClose,
  notifications,
}: Props) {
  // Use sample data if none provided
  const sampleNotifications: Notification[] = notifications || [
    {
      id: "1",
      title: "✅ Deposit Approved",
      message:
        "Your deposit has been approved and funds have been added to your account.",
      type: "deposit",
      timeAgo: "2d ago",
      read: false,
    },
    {
      id: "2",
      title: "⏳ Deposit Pending",
      message: "Your deposit request is being processed.",
      type: "deposit",
      timeAgo: "3d ago",
      read: true,
    },
  ];

  return (
    <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Background overlay */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-50"
          leave="ease-in duration-150"
          leaveFrom="opacity-50"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black" />
        </Transition.Child>

        {/* Modal panel */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white text-black shadow-xl transition-all">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-zinc-200">
                  <Dialog.Title className="text-lg font-semibold">
                    Notifications
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-zinc-500 hover:text-zinc-700"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                {/* Notification list */}
                <div className="max-h-96 overflow-y-auto divide-y divide-zinc-200">
                  {sampleNotifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 hover:bg-zinc-50 cursor-pointer ${
                        notif.read ? "bg-white" : "bg-zinc-50"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <h3 className="text-sm font-medium text-black">
                          {notif.title}
                        </h3>
                        <span className="text-xs text-zinc-400">
                          {notif.timeAgo}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-zinc-600">
                        {notif.message}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-zinc-200">
                  <button
                    onClick={onClose}
                    className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                  >
                    Close
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
