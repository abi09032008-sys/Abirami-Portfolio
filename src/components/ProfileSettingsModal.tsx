import { RotateCcw, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { portfolioData } from '../data/portfolioData';

interface ProfileSettingsModalProps {
  open: boolean;
  avatarUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  onClose: () => void;
  onSave: (settings: { avatarUrl: string; linkedinUrl: string; githubUrl: string }) => void;
}

export function ProfileSettingsModal({
  open,
  avatarUrl,
  linkedinUrl,
  githubUrl,
  onClose,
  onSave,
}: ProfileSettingsModalProps) {
  const [draftAvatar, setDraftAvatar] = useState(avatarUrl);
  const [draftLinkedin, setDraftLinkedin] = useState(linkedinUrl);
  const [draftGithub, setDraftGithub] = useState(githubUrl);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setDraftAvatar(avatarUrl);
      setDraftLinkedin(linkedinUrl);
      setDraftGithub(githubUrl);
      setError('');
    }
  }, [open, avatarUrl, linkedinUrl, githubUrl]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 512;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setError('Could not process image in this browser.');
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        setDraftAvatar(canvas.toDataURL('image/jpeg', 0.88));
        setError('');
      };
      img.onerror = () => setError('Unable to read the selected image.');
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const isValidOptionalUrl = (val: string) => {
    if (!val.trim()) return true;
    try {
      const parsed = new URL(val.trim());
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidOptionalUrl(draftLinkedin)) {
      setError('LinkedIn URL must start with https:// or http://');
      return;
    }
    if (!isValidOptionalUrl(draftGithub)) {
      setError('GitHub URL must start with https:// or http://');
      return;
    }
    onSave({
      avatarUrl: draftAvatar,
      linkedinUrl: draftLinkedin.trim(),
      githubUrl: draftGithub.trim(),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-settings-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-[#1E3561] dark:bg-[#0F1F3D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-[#1E3561]">
          <h2
            id="profile-settings-title"
            className="text-base font-semibold text-slate-900 dark:text-white"
          >
            Update Profile Photo &amp; Social Links
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-[#13264A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Photo Upload */}
          <div className="flex items-center gap-4">
            <img
              src={draftAvatar}
              alt="Profile preview"
              referrerPolicy="no-referrer"
              className="h-20 w-20 shrink-0 rounded-xl border border-slate-200 object-cover object-top dark:border-[#1E3561]"
            />
            <div className="flex flex-wrap gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-slate-200 dark:hover:border-sky-400"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Upload Photo</span>
              </button>

              <button
                type="button"
                onClick={() => setDraftAvatar(portfolioData.profile.defaultAvatar)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:border-[#1E3561] dark:text-slate-300 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="settings-linkedin"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              LinkedIn Profile URL (optional)
            </label>
            <input
              id="settings-linkedin"
              type="url"
              value={draftLinkedin}
              onChange={(e) => setDraftLinkedin(e.target.value)}
              placeholder="https://www.linkedin.com/in/your-profile"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="settings-github"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              GitHub Profile URL (optional)
            </label>
            <input
              id="settings-github"
              type="url"
              value={draftGithub}
              onChange={(e) => setDraftGithub(e.target.value)}
              placeholder="https://github.com/your-username"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-white"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 border-t border-slate-200 pt-4 dark:border-[#1E3561]">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-[#1E3561] dark:text-slate-200 dark:hover:bg-[#13264A]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[40px] items-center rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-400 dark:text-[#071124] dark:hover:bg-sky-300"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
