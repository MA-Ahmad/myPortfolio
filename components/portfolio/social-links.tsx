import { FaDev, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { PROFILE } from 'data/profile';
import { Tooltip } from 'components/shared/tooltip';
import { Panel, PanelContent } from './panel';
import { HandwrittenArrow, HandwrittenNote } from './handwritten-note';

export const SOCIAL_ICONS = {
  github: <FaGithub />,
  twitter: <FaTwitter />,
  linkedin: <FaLinkedin />,
  devto: <FaDev />,
  email: <FiMail />
};

export function SocialLinks() {
  return (
    <Panel>
      <h2 className="sr-only">Social links</h2>
      <PanelContent>
        {/* Only as wide as the icons, so leaving them on any side hides their card at once. */}
        <ul className="flex w-fit flex-wrap gap-2" data-preview-group>
          {PROFILE.socials.map((item) => {
            const isEmail = item.name === 'email';
            const link = (
              <a
                href={item.href}
                target={isEmail ? undefined : '_blank'}
                rel={isEmail ? undefined : 'noopener noreferrer'}
                className="inline-flex size-9 items-center justify-center rounded-full border border-line text-foreground/80 no-underline hover:bg-muted hover:text-foreground"
                aria-label={item.title}
                data-preview={isEmail ? undefined : item.name}
              >
                <span className="text-lg">{SOCIAL_ICONS[item.name]}</span>
              </a>
            );
            // The others show a card instead (hover-cards).
            return (
              <li key={item.name}>
                {isEmail ? <Tooltip label={`${item.title} (${item.handle})`}>{link}</Tooltip> : link}
              </li>
            );
          })}
        </ul>
      </PanelContent>

      {/* <HandwrittenNote className="-top-4 right-full mr-4 hidden w-20 flex-col items-end lg:flex">
        <span className="-rotate-6">follow me</span>
        <HandwrittenArrow className="size-7 translate-x-3 -scale-x-100 -rotate-6" />
      </HandwrittenNote> */}
    </Panel>
  );
}
