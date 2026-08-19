'use client';

import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import type { OfficialLink } from '@/config/officialLinks';

/**
 * Renders an OFFICIAL government resource. Always clearly marked as official and
 * opens in a new tab. We route the citizen here to submit themselves — no
 * integration is implied.
 */
export function OfficialLinkCard({
  link,
  onClick,
}: {
  link: OfficialLink;
  onClick?: () => void;
}) {
  const { t } = useI18n();
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="surface block rounded-xl2 p-4 hover:bg-brand-50 focus-visible:outline-none"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800">
            {t('footer.official')}
          </span>
          <p className="mt-1 text-lg font-semibold text-brand-800">{link.name} ↗</p>
          <p className="text-muted mt-1 text-sm">{link.description}</p>
          <p className="text-muted mt-1 text-xs">{link.authority}</p>
        </div>
      </div>
    </a>
  );
}
