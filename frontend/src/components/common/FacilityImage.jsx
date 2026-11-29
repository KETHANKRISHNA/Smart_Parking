import React, { useState } from 'react';
import { categoryOf, fallbackPhoto } from '../../utils/categories';

/**
 * A facility photo that always has something to show. Order of preference: the facility's own photo, then a
 * bundled photo for its category (used when there is no photo or the URL is broken or blocked), and finally a
 * tinted panel with the category icon if even that cannot load.
 */
export const FacilityImage = ({ src, category, alt = '', className = '', iconClass = 'w-10 h-10', children }) => {
  const [failed, setFailed] = useState([]);
  const { icon: Icon, tone } = categoryOf(category);
  const candidates = [src, fallbackPhoto(category, alt || src)].filter(Boolean);
  const current = candidates.find((url) => !failed.includes(url));

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${tone} ${className}`}>
      {current ? (
        <img
          key={current}
          src={current}
          alt={alt}
          loading="lazy"
          onError={() => setFailed((prev) => [...prev, current])}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <Icon className={`${iconClass} opacity-60`} strokeWidth={1.5} />
        </div>
      )}
      {children}
    </div>
  );
};
