import { useEffect } from 'react';
import Icon from './Icon';

interface SizeChartModalProps {
  open: boolean;
  type?: 'shirt' | 'trouser' | 'tshirt';
  onClose: () => void;
}

const SHIRT_ROWS = [
  ['S/36', '40.0', '27.5', '17.5', '9.5'],
  ['M/38', '42.0', '28.5', '18.2', '10.0'],
  ['L/40', '44.0', '29.5', '19.0', '10.5'],
  ['XL/42', '46.5', '30.5', '19.7', '11.0'],
  ['2XL/44', '49.0', '31.5', '20.5', '11.5'],
  ['3XL/46', '51.5', '32.0', '21.2', '12.0'],
];

const TROUSER_ROWS = [
  ['28', '29.0', '38.0', '40.0', '13.5'],
  ['30', '31.0', '40.0', '40.5', '14.0'],
  ['32', '33.0', '42.0', '41.0', '14.5'],
  ['34', '35.0', '44.0', '41.5', '15.0'],
  ['36', '37.0', '46.0', '42.0', '15.5'],
  ['38', '39.0', '48.0', '42.5', '16.0'],
];

export default function SizeChartModal({
  open,
  type = 'shirt',
  onClose,
}: SizeChartModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isTrouser = type === 'trouser';
  const headers = isTrouser
    ? ['Size', 'Waist (in)', 'Hip (in)', 'Length (in)', 'Bottom (in)']
    : ['Size', 'Chest (in)', 'Length (in)', 'Shoulder (in)', 'Sleeve (in)'];
  const rows = isTrouser ? TROUSER_ROWS : SHIRT_ROWS;

  return (
    <div className="rf-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="rf-size-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Size Chart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rf-size-modal__head">
          <h2>Best fit size chart</h2>
          <button
            type="button"
            className="rf-icon-btn"
            aria-label="Close size chart"
            onClick={onClose}
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="rf-size-modal__body">
          <table className="rf-size-table">
            <thead>
              <tr>
                {headers.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, idx) => (
                    <td key={idx}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="rf-size-modal__note">
            Garment measurements in inches. Tolerance +/- 0.5 inch.
          </p>
        </div>
      </div>
    </div>
  );
}
