import { ArrowUpRight, Headphones, MessagesSquare, Mic2, MonitorPlay, PhoneCall, Presentation, ShoppingBag } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Episode } from './videos';

const introductoryLinks = [
  {
    title: 'Darknet Diaries',
    url: 'https://darknetdiaries.com/subscribe/',
    action: 'Listen',
    description: 'Hear true stories of cybercrime on Apple Podcasts or Spotify.',
    icon: Headphones,
    color: '#cbb9ff',
  },
  {
    title: 'Scammer Payback',
    url: 'https://www.youtube.com/@ScammerPayback',
    action: 'Watch',
    description: 'Watch scam calls on YouTube and hear how callers try to rush you. If it happens to you, hang up.',
    icon: PhoneCall,
    color: '#ffb784',
  },
  {
    title: 'John Hammond',
    url: 'https://www.youtube.com/@_JohnHammond',
    action: 'Watch',
    description: 'Ready for more detail? Follow his technical investigations of suspicious messages on YouTube.',
    icon: MonitorPlay,
    color: '#a3d5ff',
  },
  {
    title: 'Be Connected',
    url: 'https://beconnected.esafety.gov.au/online-safety-presentations',
    action: 'Find a session',
    description: 'Join a free online safety webinar for older Australians run by the eSafety Commissioner.',
    icon: Presentation,
    color: '#83dfc9',
  },
];

const australianLinks = [
  {
    title: 'Girls Talk Cyber',
    url: 'https://girlstalkcyber.com/',
    action: 'Listen',
    description: 'Join Em and Jules for practical advice in plain English. Try episode 33 on getting your passwords sorted.',
    icon: Mic2,
    color: '#f9b2c9',
  },
  {
    title: 'Anatomy of a Scam',
    url: 'https://podcasts.apple.com/au/podcast/anatomy-of-a-scam/id1651970109',
    action: 'Listen',
    description: 'Deb Knight and Trevor Long share real experiences. Look for the episode on buying and selling online. Made with CommBank.',
    icon: ShoppingBag,
    color: '#ffda76',
  },
  {
    title: 'Troy Hunt’s Weekly Update',
    url: 'https://www.youtube.com/channel/UCD6MWz4A61JaeGrvyoYl-rQ',
    action: 'Watch',
    description: 'For a more technical look at data breaches, watch the Australian founder of Have I Been Pwned on YouTube.',
    icon: MonitorPlay,
    color: '#9edff6',
  },
];

const introductions = {
  path: './#creator-links',
  label: 'Podcasts, videos and webinars',
  links: introductoryLinks,
  suggestion: <><strong>Watch with a friend.</strong> Take turns pointing out one warning sign. What would make you stop and check?</>,
};

const australianShows = {
  path: './#australian-creators',
  label: 'Australian podcasts and videos',
  links: australianLinks,
  suggestion: <><strong>Share one thing you learnt.</strong> Tell someone about a tip that surprised you. When could they use it?</>,
};

export const learningGuide = (video: Episode) => video.slug === 'australian-creators' ? australianShows : introductions;

export function LearningRow({ video, children }: { video: Episode; children: ReactNode }) {
  const { links, label, suggestion } = learningGuide(video);
  return (
    <div className="learning-content" role="group" aria-label={video.title}
      id={video.slug === 'learn-more' ? undefined : video.slug}>
      <div>
        {children}
        <div className="watch-together">
          <MessagesSquare size={24} aria-hidden="true" />
          <p>{suggestion}</p>
        </div>
      </div>
      <ul className="learning-links" aria-label={label}>
        {links.map(({ title, url, action, description, icon: Icon, color }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <span className="resource-icon" style={{ backgroundColor: color }}>
                <Icon size={25} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="resource-address">
                {action}
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
