import { useEffect, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { FeedbackCategory } from '../types/claims';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (category: FeedbackCategory, message: string) => void;
}

const CATEGORIES: FeedbackCategory[] = [
  'Wrong Prediction',
  'Missing Data',
  'Usability Issue',
  'Other',
];

const MAX_LENGTH = 2000;

export function FeedbackModal({ isOpen, onClose, onSubmit }: FeedbackModalProps) {
  const [category, setCategory] = useState<FeedbackCategory>('Wrong Prediction');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCategory('Wrong Prediction');
    setMessage('');
    setSubmitted(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = message.trim();
  const canSend = trimmed.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    onSubmit(category, trimmed);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] bg-white rounded-[12px] shadow-2xl border border-[#E5E5E5] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-7 py-5 border-b border-[#E5E5E5] flex items-center justify-between gap-4">
          <h2
            id="feedback-modal-title"
            className="text-lg font-bold text-[#111111]"
          >
            Send Feedback
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feedback modal"
            className="p-1 -mr-1 text-[#555555] hover:text-[#111111] rounded-full hover:bg-[#F5F5F5] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B5122B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="px-7 py-16 text-center text-sm text-[#111111]">
            Thanks, sent
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="px-7 py-6">
              <div>
                <label
                  htmlFor="feedback-category"
                  className="block text-sm font-medium text-[#111111] mb-2"
                >
                  Category
                </label>
                <div className="relative">
                  <select
                    id="feedback-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as FeedbackCategory)
                    }
                    className="appearance-none w-full bg-white border border-[#D4D4D4] hover:border-[#A3A3A3] focus:border-[#111111] focus:outline-none rounded-[6px] pl-3.5 pr-9 py-2.5 text-sm text-[#111111] cursor-pointer transition-colors duration-150"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#555555] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="feedback-message"
                  className="block text-sm font-medium text-[#111111] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="feedback-message"
                  value={message}
                  maxLength={MAX_LENGTH}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the issue or feedback..."
                  rows={5}
                  className="w-full bg-white border border-[#555555] focus:border-[#111111] focus:outline-none rounded-[6px] p-3 text-sm text-[#111111] placeholder:text-[#999999] resize-y"
                />
                <div className="mt-1.5 text-right text-xs text-[#777777] tabular-nums">
                  {message.length}/{MAX_LENGTH}
                </div>
              </div>

              <p className="mt-3 text-xs text-[#777777]">
                Only the current page is sent with your feedback.
              </p>
            </div>

            <div className="px-7 py-4 border-t border-[#E5E5E5] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-white border border-[#D4D4D4] text-[#111111] hover:bg-[#F5F5F5] text-sm font-medium px-5 py-2 whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!canSend}
                className="rounded-full bg-[#B5122B] hover:bg-[#9A0F24] disabled:opacity-45 disabled:hover:bg-[#B5122B] disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5122B]"
              >
                Send
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
