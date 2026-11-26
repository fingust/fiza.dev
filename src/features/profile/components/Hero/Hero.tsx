import { MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { profile } from '../../data/profile';
import styles from './Hero.module.css';

interface HeroProps {
  /** Calls to action shown under the introduction, e.g. links to other pages. */
  actions?: ReactNode;
}

/** Introduction at the top of the site: name, job title and location. */
export function Hero({ actions }: HeroProps) {
  return (
    <section>
      <h1 className={styles.name}>{profile.name}</h1>
      <p className={styles.title}>{profile.title}</p>
      <p className={styles.location}>
        <MapPin size={18} aria-hidden="true" />
        {profile.location}
      </p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </section>
  );
}
