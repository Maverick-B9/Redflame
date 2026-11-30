import { Link } from 'react-router-dom';
import type { ColourSibling } from '../data';
import Img from './Img';

interface ColourSiblingsProps {
  currentHandle: string;
  currentColour?: string;
  siblings?: ColourSibling[];
}

export default function ColourSiblings({
  currentHandle,
  currentColour,
  siblings,
}: ColourSiblingsProps) {
  if (!siblings?.length) return null;

  return (
    <div className="rf-colour-siblings">
      {currentColour && (
        <div className="rf-colour-siblings__label">Color - {currentColour}</div>
      )}
      <div className="rf-colour-siblings__list">
        {siblings.map((sib) => {
          const isCurrent = sib.handle === currentHandle;
          return (
            <Link
              key={sib.handle}
              to={`/products/${sib.handle}`}
              title={sib.colour}
              aria-label={`Color ${sib.colour}`}
              className={`rf-colour-siblings__item${isCurrent ? ' is-current' : ''}`}
            >
              <Img src={sib.image} alt={sib.colour} defaultWidth={165} loading="lazy" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
