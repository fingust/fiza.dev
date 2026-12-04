import { MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import styles from './Hero.module.css';

interface HeroProps {
  name: string;
  title: string;
  location: string;
  /** Calls to action shown under the introduction, e.g. links to other pages. */
  actions?: ReactNode;
}

/** Introduction at the top of the site: name, job title and location. */
export function Hero({ name, title, location, actions }: HeroProps) {
  return (
    <section>
      <h1 className={styles.name}>{name}</h1>
      <p className={styles.title}>{title}</p>
      <p className={styles.location}>
        <MapPin size={18} aria-hidden="true" />
        {location}
      </p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </section>
  );
}
