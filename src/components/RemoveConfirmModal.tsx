import { useEffect } from 'react';
import Icon from './Icon';

interface RemoveConfirmModalProps {
  open: boolean;
  itemTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function RemoveConfirmModal({
  open,
  itemTitle,
  onConfirm,
  onCancel,
}: RemoveConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div className="rf-modal-backdrop" onClick={onCancel} role="presentation">
      <div
        id="remove_modal"
        className="rf-remove-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Remove item confirmation"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rf-remove-modal__row">
          <h3 className="rf-remove-modal__title">
            Remove {itemTitle} from your cart?
          </h3>
          <button
            type="button"
            className="rf-icon-btn"
            aria-label="Cancel removal"
            onClick={onCancel}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="rf-remove-modal__actions">
          <button
            type="button"
            className="rf-btn rf-btn--secondary"
            onClick={onCancel}
          >
            Keep Item
          </button>
          <button
            type="button"
            className="rf-btn rf-btn--primary rf-remove-modal__confirm"
            onClick={onConfirm}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
