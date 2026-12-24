import React from 'react';
import { Keyboard, X } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { keys: ['Space'], desc: 'Play / Pause Studio execution' },
  { keys: ['←', '→'], desc: 'Step backward / forward one frame' },
  { keys: ['R'], desc: 'Reset execution to frame 0' },
  { keys: ['M'], desc: 'Toggle Web Audio synthesizer mute' },
  { keys: ['1', '–', '5'], desc: 'Switch language (Python, Rust, C, C#, Java)' },
  { keys: ['/'], desc: 'Focus algorithm catalog search' },
  { keys: ['?'], desc: 'Open / close this shortcuts sheet' },
];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1f1d2b]/45">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md card overflow-hidden animate-fade-in">
        <div className="px-5 py-3.5 bg-[#ffd84d] border-b-2 border-[#1f1d2b] flex items-center justify-between">
          <div className="flex items-center gap-2 text-base font-bold text-[#1f1d2b]">
            <Keyboard className="w-4 h-4" />
            Keyboard Shortcuts
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-sm bg-white p-1"
            aria-label="Close shortcuts modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-2 bg-[#fffdf7]">
          {SHORTCUTS.map((s) => (
            <div
              key={s.desc}
              className="flex items-center justify-between gap-4 px-3 py-2 rounded-[10px] bg-white border-2 border-[#1f1d2b]"
            >
              <span className="text-xs font-medium text-[#1f1d2b]">{s.desc}</span>
              <div className="flex items-center gap-1 shrink-0">
                {s.keys.map((k, idx) =>
                  k === '–' ? (
                    <span key={idx} className="text-xs text-[#77738c] font-mono">
                      –
                    </span>
                  ) : (
                    <kbd
                      key={idx}
                      className="px-2 py-0.5 rounded-[6px] bg-[#ece6ff] border-2 border-[#1f1d2b] text-[11px] font-mono font-bold text-[#1f1d2b]"
                    >
                      {k}
                    </kbd>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
