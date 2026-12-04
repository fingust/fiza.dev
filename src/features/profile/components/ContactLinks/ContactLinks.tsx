import { announce } from '@react-aria/live-announcer';
import { Check, Copy, Mail, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LinkedInIcon } from '@/shared/icons';
import { ButtonLink } from '@/shared/ui/atoms/ButtonLink';
import { IconButton } from '@/shared/ui/atoms/IconButton';
import { IconSwap } from '@/shared/ui/atoms/IconSwap';
import { Tooltip } from '@/shared/ui/atoms/Tooltip';
import styles from './ContactLinks.module.css';

/** How long the copy result stays on the button before it resets. */
const RESULT_DURATION_MS = 2000;

type CopyResult = 'copied' | 'failed';

const RESULT_LABELS: Record<CopyResult, string> = {
  copied: 'Email copied',
  failed: 'Copy failed',
};

interface ContactLinksProps {
  email: string;
  linkedinUrl: string;
}

/** Ways to get in touch, as buttons. */
export function ContactLinks({ email, linkedinUrl }: ContactLinksProps) {
  // The result is kept after the button resets, so the icon doesn't change while fading out.
  const [result, setResult] = useState<CopyResult>('copied');
  const [isShowingResult, setIsShowingResult] = useState(false);

  useEffect(() => {
    if (!isShowingResult) return;
    const timeout = setTimeout(() => setIsShowingResult(false), RESULT_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [isShowingResult]);

  const showResult = (nextResult: CopyResult) => {
    setResult(nextResult);
    setIsShowingResult(true);
    announce(RESULT_LABELS[nextResult]);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      showResult('copied');
    } catch {
      showResult('failed');
    }
  };

  const copyLabel = isShowingResult ? RESULT_LABELS[result] : 'Copy email';

  return (
    <div className={styles.links}>
      <span className={styles.email}>
        <ButtonLink to={`mailto:${email}`} variant="secondary">
          <Mail aria-hidden="true" />
          {email}
        </ButtonLink>

        <Tooltip content={copyLabel} closeOnPress={false}>
          <IconButton label={copyLabel} onClick={copyEmail}>
            <IconSwap
              first={<Copy />}
              second={result === 'copied' ? <Check /> : <X />}
              isSwapped={isShowingResult}
            />
          </IconButton>
        </Tooltip>
      </span>

      <ButtonLink to={linkedinUrl} variant="secondary">
        <LinkedInIcon />
        LinkedIn
      </ButtonLink>
    </div>
  );
}
