import React from 'react';
import { ToastAlertBox } from './ToastAlertBox';
import classNames from 'classnames';

type ToastId = string;

/** @deprecated use variant="information" instead */
const info = 'info';

export type ToastVariants = 'success' | 'information' | typeof info;

type ToastType = {
  title?: string;
  content: React.ReactNode;
  id: ToastId;
  variant: ToastVariants;
  isBeingRemoved: boolean;
};

type ToastContextType = {
  addToast: (payload: AddToastPayload | string) => void;
  removeToast: (id: ToastId) => void;
  toasts: ToastType[];
};

export type AddToastPayload = {
  title?: string;
  content: React.ReactNode;
  variant?: ToastVariants;
};

type ToastAction =
  | { type: 'ADD_TOAST'; payload: ToastType }
  | { type: 'REMOVE_TOAST'; payload: ToastId }
  | { type: 'PLAY_EXIT_ANIMATION'; payload: ToastId };

const EXIT_ANIMATION_TIME = 400;

const ToastContext = React.createContext<ToastContextType | null>(null);

const toastReducer = (
  prevToasts: ToastType[],
  action: ToastAction,
): ToastType[] => {
  switch (action.type) {
    case 'ADD_TOAST':
      return [action.payload, ...prevToasts];
    case 'PLAY_EXIT_ANIMATION':
      return prevToasts.map(toast => {
        if (toast.id === action.payload)
          return { ...toast, isBeingRemoved: true };
        return toast;
      });
    case 'REMOVE_TOAST':
      return prevToasts.filter(toast => toast.id !== action.payload);
  }
};

const createUniqueId = () => Math.random().toString().substring(2);

// Clears both the removal and the exit animation timer of a toast
const clearTimers = (timers: { [key: string]: number }, id: ToastId) => {
  for (const key of [id, id + 'animation']) {
    window.clearTimeout(timers[key]);
    delete timers[key];
  }
};

// innerText keeps nested blocks apart; jsdom lacks it, so fall back to textContent
const toastText = (container: HTMLElement | null, toast: ToastType) => {
  const content =
    typeof toast.content === 'string'
      ? toast.content
      : Array.from(
          container?.querySelector(
            `[data-toast-id="${toast.id}"] .eds-alert-box__content`,
          )?.childNodes ?? [],
        )
          .filter(
            node =>
              !(
                node instanceof Element &&
                node.classList.contains('eds-alert-box__title')
              ),
          )
          .map(node =>
            node instanceof HTMLElement
              ? node.innerText ?? node.textContent
              : node.textContent,
          )
          .join(' ');
  return [toast.title, content]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const createToast = (
  toast: AddToastPayload | string,
  id: ToastId,
): ToastType => {
  if (typeof toast === 'string') {
    return { id, content: toast, variant: 'success', isBeingRemoved: false };
  } else {
    return { id, variant: 'success', isBeingRemoved: false, ...toast };
  }
};

export type ToastProviderProps = {
  /** Antall millisekunder før toasts forsvinner av seg selv
   * @default 6000
   */
  delay?: number;
  /** Plasseringen av toasts
   * @default "bottom-right"
   */
  position?: 'bottom-right' | 'top-right';
  /** Ekstra klassenavn til ToastProvider-wrapperen */
  className?: string;
  /** Ekstra styling som sendes til ToastProvider-wrapperen */
  style?: React.CSSProperties;
  /** Innholdet */
  children: React.ReactNode;
};

export const ToastProvider = ({
  delay = 6000,
  children,
  position = 'bottom-right',
  className,
  style,
}: ToastProviderProps) => {
  const [toasts, dispatch] = React.useReducer(toastReducer, []);
  const timeoutIdRefs = React.useRef<{ [key: string]: number }>({});
  const isHovering = React.useRef(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  // Where keyboard focus came from before it entered the toasts
  const returnFocusRef = React.useRef<HTMLElement | null>(null);
  // Set when a toast is closed, so the countdown is resumed after it is gone
  const closedToast = React.useRef(false);
  const [announcements, setAnnouncements] = React.useState<
    { id: ToastId; text: string }[]
  >([]);

  // Screen readers only read changes in a live region that already exists, so
  // a new toast is read through this always-mounted region, not the toast.
  // It gets the toast as plain text, without the close button or any links.
  React.useEffect(() => {
    setAnnouncements(previous =>
      toasts
        .slice(0, 3)
        .filter(toast => !toast.isBeingRemoved)
        .map(
          toast =>
            previous.find(announcement => announcement.id === toast.id) ?? {
              id: toast.id,
              text: toastText(containerRef.current, toast),
            },
        ),
    );
  }, [toasts]);

  // Also clears the exit animation timer, which is still set when a toast is
  // closed before it starts sliding out
  const removeToast = React.useCallback((id: ToastId) => {
    clearTimers(timeoutIdRefs.current, id);
    dispatch({ type: 'REMOVE_TOAST', payload: id });
  }, []);

  const playExitAnimation = React.useCallback((id: ToastId) => {
    window.clearTimeout(timeoutIdRefs.current[id + 'animation']);
    dispatch({ type: 'PLAY_EXIT_ANIMATION', payload: id });
    delete timeoutIdRefs.current[id + 'animation'];
  }, []);

  const removeToastWithAnimationAfterDelay = React.useCallback(
    (id: ToastId, delay: number) => {
      timeoutIdRefs.current[id + 'animation'] = window.setTimeout(
        () => playExitAnimation(id),
        delay - EXIT_ANIMATION_TIME,
      );
      timeoutIdRefs.current[id] = window.setTimeout(
        () => removeToast(id),
        delay,
      );
    },
    [timeoutIdRefs, playExitAnimation, removeToast],
  );

  const addToast = React.useCallback(
    (toast: AddToastPayload | string) => {
      const id = createUniqueId();
      const payload = createToast(toast, id);
      dispatch({ type: 'ADD_TOAST', payload });
      removeToastWithAnimationAfterDelay(id, delay);
    },
    [delay, removeToastWithAnimationAfterDelay],
  );

  // A toast that is already sliding out keeps its timer, so it is removed on time
  const pauseToasts = () =>
    toasts
      .filter(toast => !toast.isBeingRemoved)
      .forEach(toast => clearTimers(timeoutIdRefs.current, toast.id));

  const resumeToasts = () => {
    pauseToasts();
    toasts
      .filter(toast => !toast.isBeingRemoved)
      .forEach(toast => {
        removeToastWithAnimationAfterDelay(toast.id, delay);
      });
  };

  const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    const from = event.relatedTarget;
    if (from instanceof HTMLElement && !containerRef.current?.contains(from))
      returnFocusRef.current = from;
    pauseToasts();
  };

  // Closing the toast that has focus would drop focus to <body>, so move it to
  // the nearest other toast, or back to where the user came from
  const moveFocusFromClosingToast = (toastId: ToastId) => {
    const active = document.activeElement;
    // A mouse click can leave the close button focused, but not :focus-visible,
    // and only a keyboard user should have focus moved for them
    if (!active?.matches(':focus-visible')) return;
    if (!active.closest(`[data-toast-id="${toastId}"]`)) return;
    const closeButtons = Array.from(
      containerRef.current?.querySelectorAll<HTMLElement>(
        '[data-toast-id]:not(.eds-alert-box--toast--exit-animation) .eds-alert-box__close-button',
      ) ?? [],
    );
    const index = closeButtons.findIndex(button => button.contains(active));
    const nearest = closeButtons[index + 1] ?? closeButtons[index - 1];
    const returnTo = returnFocusRef.current?.isConnected
      ? returnFocusRef.current
      : undefined;
    (nearest ?? returnTo)?.focus();
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (containerRef.current?.contains(event.relatedTarget)) return;
    if (isHovering.current) return;
    resumeToasts();
  };

  const handleMouseEnter = () => {
    isHovering.current = true;
    pauseToasts();
  };

  const handleMouseLeave = () => {
    isHovering.current = false;
    if (containerRef.current?.contains(document.activeElement)) return;
    resumeToasts();
  };

  const handleClose = (toastId: ToastId) => () => {
    moveFocusFromClosingToast(toastId);
    removeToast(toastId);
    closedToast.current = true;
  };

  // Runs after a close, with the closed toast already out of the list, so no
  // timers are set for it. Hover is tracked on the container, so a toast that
  // moves under the pointer keeps the countdown paused.
  React.useEffect(() => {
    // The container unmounts with the last toast, and no mouseleave fires
    if (toasts.length === 0) isHovering.current = false;
    if (!closedToast.current) return;
    closedToast.current = false;
    if (isHovering.current) return;
    if (containerRef.current?.contains(document.activeElement)) return;
    resumeToasts();
  });

  const contextValue = React.useMemo(
    () => ({ toasts, addToast, removeToast }),
    [addToast, removeToast, toasts],
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {toasts.length > 0 && (
        <div
          className={classNames(
            'eds-toast-container',
            `eds-toast-container--${position}`,
            className,
          )}
          style={style}
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {toasts.slice(0, 3).map(toastToShow => (
            <ToastAlertBox
              data-toast-id={toastToShow.id}
              // Keeps role="status", but the announcer below reads the toast,
              // so it is not read twice or with its close button
              aria-live="off"
              variant={toastToShow.variant}
              title={toastToShow.title}
              onClose={handleClose(toastToShow.id)}
              onFocus={handleFocus}
              onBlur={handleBlur}
              closable
              toastIsBeingRemoved={toastToShow.isBeingRemoved}
              key={toastToShow.id}
            >
              {toastToShow.content}
            </ToastAlertBox>
          ))}
        </div>
      )}
      {children}
      {/* No role, so getByRole('status') still finds only the toasts */}
      <div aria-live="polite" className="eds-toast-announcer">
        {announcements.map(announcement => (
          <div key={announcement.id}>{announcement.text}</div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast: () => {
  addToast: (payload: AddToastPayload | string) => void;
} = () => {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error(
      'You need to wrap your component in a ToastProvider component in ' +
        'order to use the useToast hook',
    );
  }
  const { addToast } = context;
  return {
    addToast,
  };
};
