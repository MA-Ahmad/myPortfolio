import { useState } from 'react';
import { ChevronDownIcon } from 'lucide-react';
import { EXPERIENCES } from 'data/profile';
import { Panel, PanelHeader, PanelTitle } from '../panel';
import { ExperienceItem } from './experience-item';

const ID = 'experience';
const MAX = 3;

export function Experiences() {
  const [open, setOpen] = useState(false);

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`} className="text-foreground no-underline">
            Experience
          </a>
        </PanelTitle>
      </PanelHeader>

      <div className="px-4">
        {/* All of them are in the server-rendered HTML; the older ones only stay hidden until asked for. */}
        {EXPERIENCES.map((experience, index) => (
          <div key={experience.id} hidden={!open && index >= MAX}>
            <ExperienceItem experience={experience} />
          </div>
        ))}
      </div>

      {EXPERIENCES.length > MAX ? (
        <div className="-mt-px flex items-center justify-center py-4">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex items-center gap-2 rounded-md border border-line bg-muted px-3 py-1.5 text-sm shadow-[inset_0_0_1px] shadow-foreground/20"
          >
            <span>{open ? 'Show less' : 'Show more'}</span>
            <ChevronDownIcon className={open ? 'rotate-180' : undefined} size={16} />
          </button>
        </div>
      ) : null}
    </Panel>
  );
}
