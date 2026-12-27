import { ArrowUpRight, Headphones, MonitorPlay, PhoneCall, Presentation } from 'lucide-react';

const links = [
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

export function LearningLinks() {
  return (
    <ul className="learning-links" aria-label="Podcasts, videos and webinars">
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
  );
}
