import { useRef } from 'react';

/**
 * Props for a modal backdrop that closes only on a genuine click on the backdrop itself.
 *
 * A plain onClick on the backdrop also fires when the user presses the mouse inside the dialog
 * (e.g. to select text in an input) and releases it outside: the browser dispatches the click to the
 * common ancestor, which is the backdrop. That made forms close while copying text. Requiring the
 * press to START on the backdrop as well avoids it.
 */
export const useBackdropClose = (onClose) => {
  const pressedOnBackdrop = useRef(false);

  return {
    onMouseDown: (e) => {
      pressedOnBackdrop.current = e.target === e.currentTarget;
    },
    onClick: (e) => {
      const genuine = pressedOnBackdrop.current && e.target === e.currentTarget;
      pressedOnBackdrop.current = false;
      if (genuine) onClose();
    },
  };
};
