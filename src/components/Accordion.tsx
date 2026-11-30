import { useState, type ReactNode } from 'react';

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export default function Accordion({ items, allowMultiple = true }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div id="main-wrapper-discp" className="rf-accordions">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className={`prodct-disc-tab${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="qs"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
            >
              <h5>{item.title}</h5>
              <img
                src="/icons/accordion-chevron.svg"
                alt=""
                className="arrow"
                width={14}
                height={14}
              />
            </button>
            {isOpen && <div className="content">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
