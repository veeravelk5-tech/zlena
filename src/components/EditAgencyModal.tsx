import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  AgencyProfile,
  DEFAULT_AGENCY_PROFILE,
  deriveAgencyMeta,
} from '../data/strategyData';

interface EditAgencyModalProps {
  isOpen: boolean;
  profile: AgencyProfile;
  onClose: () => void;
  onSave: (nextProfile: AgencyProfile) => void;
}

export const EditAgencyModal: React.FC<EditAgencyModalProps> = ({
  isOpen,
  profile,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [city, setCity] = useState(profile.city);

  useEffect(() => {
    if (isOpen) {
      setName(profile.name);
      setPhone(profile.phone);
      setCity(profile.city);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const previewMeta = deriveAgencyMeta({ name, phone, city });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim() || DEFAULT_AGENCY_PROFILE.name,
      phone: phone.trim() || DEFAULT_AGENCY_PROFILE.phone,
      city: city.trim() || DEFAULT_AGENCY_PROFILE.city,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-agency-title"
    >
      <div
        className="bg-white border border-stone-200 rounded-lg w-full max-w-md overflow-hidden shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 id="edit-agency-title" className="text-base font-semibold text-stone-900">
              Update Agency Details
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Updates all strategy modules, WhatsApp scripts, and handles automatically
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-stone-500 hover:text-stone-900 rounded-md"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="agency-name-input" className="block text-xs font-semibold text-stone-800">
              Agency Name
            </label>
            <input
              id="agency-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Veera Travel Agency"
              autoFocus
              className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-teal-700"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="agency-phone-input" className="block text-xs font-semibold text-stone-800">
              Contact Phone Number
            </label>
            <input
              id="agency-phone-input"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., 7867546792"
              className="w-full px-3 py-2 text-sm font-mono-num border border-stone-300 rounded-md focus:outline-none focus:border-teal-700"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="agency-city-input" className="block text-xs font-semibold text-stone-800">
              Location
            </label>
            <input
              id="agency-city-input"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Chennai, Tamil Nadu, India"
              className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-teal-700"
            />
          </div>

          <div className="bg-[#FAF8F4] border border-stone-200 rounded-md p-3 text-xs space-y-1">
            <div className="text-stone-500 font-medium">Auto-Generated Brand Preview</div>
            <div className="text-stone-800">
              Handle: <span className="font-mono-num text-teal-800">{previewMeta.handle}</span>
              <span className="mx-2 text-stone-300">·</span>
              Domain: <span className="font-mono-num text-teal-800">{previewMeta.domainIn}</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setName(DEFAULT_AGENCY_PROFILE.name);
                setPhone(DEFAULT_AGENCY_PROFILE.phone);
                setCity(DEFAULT_AGENCY_PROFILE.city);
              }}
              className="px-3 py-2 text-xs font-medium text-stone-600 hover:text-stone-900"
            >
              Reset Default
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0A363D] hover:bg-teal-800 rounded-md transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
