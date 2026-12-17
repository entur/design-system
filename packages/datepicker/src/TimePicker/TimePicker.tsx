import React, { useEffect, useId, useRef, useState } from 'react';
import classNames from 'classnames';
import { useTimeField } from '@react-aria/datepicker';
import { I18nProvider, useLocale } from '@react-aria/i18n';
import { useTimeFieldState } from '@react-stately/datepicker';
import { now } from '@internationalized/date';

import type {
  AriaTimeFieldProps,
  MappedTimeValue,
  TimeValue,
} from '@react-types/datepicker';

import { VisuallyHidden } from '@entur/a11y';
import {
  BaseFormControl,
  BaseFormControlProps,
  useFeedbackDescription,
} from '@entur/form';
import { VariantType } from '@entur/utils';

import { FieldSegment } from '../shared/FieldSegment';
import { TimePickerArrowButton } from './TimePickerArrowButton';
import { convertValueToType, modulo } from '../shared/utils';

import './TimePicker.scss';

/** @deprecated use variant="information" instead */
const info = 'info';
/** @deprecated use variant="negative" instead */
const error = 'error';

type ExtendedTimePickerProps<TimeType extends TimeValue> = Omit<
  AriaTimeFieldProps<TimeType>,
  | keyof BaseTimePickerProps<TimeValue>
  | 'value'
  | 'defaultValue'
  | 'hideTimeZone'
  | 'placeholder'
  | 'minValue'
  | 'maxValue'
> &
  Omit<
    Partial<BaseFormControlProps>,
    | keyof BaseTimePickerProps<TimeType>
    | 'children'
    | 'defaultValue'
    | 'value'
    | 'isFilled'
    | 'size'
  >;

type BaseTimePickerProps<TimeType extends TimeValue> = {
  /** Den valgte tiden. Tid i '@internationalized/date'-pakkens format */
  selectedTime: TimeType | null;
  /** Kalles når tiden endres. Tid i '@internationalized/date'-pakkens format */
  onChange: (value: MappedTimeValue<TimeType> | null) => void;
  /** Label til TimePicker */
  label: string;
  /** Minutter som legges til eller trekkes fra ved klikk på pilene i TimePicker.
   *  Rundes av til nærmeste hele 'minuteIncrement' som går opp i 60.
   *
   *  OBS: Støtter kun verdier <= 60 og multiplum av 60.
   *  @default 30
   */
  minuteIncrementForArrowButtons?: number;
  /** BCP47-språkkoden til locale-en du ønsker å bruke.
   * @default Brukerenhetens selvvalgte locale
   */
  locale?: string;
  /** Viser den gjeldende tidssonen hvis en er valgt
   * @default false
   */
  showTimeZone?: boolean;
  /** Viser sekunder i tillegg til minutter og timer
   * @default false
   */
  showSeconds?: boolean;
  /** Aria-label for venstrepil-knappen som trekker fra tid
   * @default `Trekk fra ${minuteIncrementForArrowButtons} minutter`
   */
  leftArrowButtonAriaLabel?: string;
  /** Aria-label for høyrepil-knappen som legger til tid
   * @default `Legg til ${minuteIncrementForArrowButtons} minutter`
   */
  rightArrowButtonAriaLabel?: string;
  /** Tekst foran valgt tid, som skjermlesere leser opp
   * @default 'valgt tid'
   */
  selectedTimeAriaLabel?: string;
  /** Varselmelding, som vil komme under TimePicker */
  feedback?: string;
  /** Valideringsvariant*/
  variant?: VariantType | typeof error | typeof info;
  labelTooltip?: React.ReactNode;
  disabled?: boolean;
  readOnly?: boolean;
  inputRef?: React.ForwardedRef<HTMLDivElement>;
  /** Tvinger typen på onChange til den gitte typen.
   * Dette er nyttig når utgangsverdien din er 'null', men du ønsker at
   * TimePicker alltid skal returnere f.eks Time.
   *
   * Som standard returnerer onChange TimeValue basert på selectedTime,
   * eller ZonedDateTime hvis selectedTime er 'null'.
   *
   * @default undefined
   */
  forcedReturnType?: 'Time' | 'CalendarDateTime' | 'ZonedDateTime';
  forcedTimeZone?: string;
  /** Ekstra klassenavn */
  className?: string;
  style?: React.CSSProperties;
};

const timeKey = (time: TimeValue) =>
  `${time.hour}:${time.minute}:${time.second}`;

const formatSelectedTime = (
  time: TimeValue,
  showSeconds: boolean,
  ariaLabel: string,
  locale: string,
  hourCycle?: 12 | 24,
) =>
  ariaLabel +
  ': ' +
  new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
    hourCycle:
      hourCycle === undefined ? undefined : hourCycle === 12 ? 'h12' : 'h23',
    timeZone: 'UTC',
  }).format(
    new Date(Date.UTC(2000, 0, 1, time.hour, time.minute, time.second)),
  );

export type TimePickerProps<TimeType extends TimeValue> =
  BaseTimePickerProps<TimeType> & ExtendedTimePickerProps<TimeType>;

export const TimePicker = <TimeType extends TimeValue>({
  // normalize undefined to null so the picker stays controlled and empty
  selectedTime = null,
  onChange,
  disabled,
  readOnly,
  className,
  style,
  label,
  labelTooltip,
  feedback,
  granularity,
  variant,
  locale: customLocale,
  showTimeZone,
  showSeconds = false,
  minuteIncrementForArrowButtons = 30,
  leftArrowButtonAriaLabel = `Trekk fra ${minuteIncrementForArrowButtons} minutter`,
  rightArrowButtonAriaLabel = `Legg til ${minuteIncrementForArrowButtons} minutter`,
  selectedTimeAriaLabel = 'valgt tid',
  inputRef,
  forcedReturnType,
  forcedTimeZone,
  append,
  prepend,
  ariaAlertOnFeedback,
  feedbackProps,
  ...rest
}: TimePickerProps<TimeType>) => {
  let { locale } = useLocale();
  if (customLocale) locale = customLocale;
  const timePickerId = `eds-timepicker${useId()}`;
  const { feedbackId, 'aria-describedby': describedBy } =
    useFeedbackDescription({
      feedback,
      variant,
      feedbackProps,
      'aria-describedby': classNames(
        rest['aria-describedby'],
        timePickerId + 'description',
      ),
    });

  const timeZone =
    forcedTimeZone ??
    (selectedTime !== null && 'timeZone' in selectedTime
      ? (selectedTime.timeZone as string)
      : 'Europe/Oslo');

  const handleOnChange = (value: MappedTimeValue<TimeType> | null) => {
    if (forcedReturnType !== undefined || !selectedTime) {
      return onChange(
        convertValueToType({
          value,
          type: forcedReturnType ?? 'ZonedDateTime',
          timezone: timeZone,
        }) as MappedTimeValue<TimeType> | null,
      );
    }

    onChange(value);
  };

  // The time an arrow press asked for. Only that value is announced, since
  // the consumer may update selectedTime later, or not at all
  const pendingArrowValue = useRef<string | null>(null);
  const state = useTimeFieldState({
    onChange: value => {
      pendingArrowValue.current = null;
      handleOnChange(value);
    },
    label: label,
    locale,
    value: selectedTime,
    granularity: granularity ?? showSeconds ? 'second' : 'minute',
    hideTimeZone: !showTimeZone,
    isDisabled: disabled || readOnly,
    shouldForceLeadingZeros: true,
    ...rest,
  });
  const timeFieldRef = useRef<HTMLDivElement>(null);
  const { labelProps, fieldProps } = useTimeField<TimeType>(
    { ...rest, label: label },
    state,
    timeFieldRef,
  );
  const id = `timepicker${useId()}`;

  const getCurrentTime = () => {
    const getCurrentTimeWithCorrectType = convertValueToType({
      value: now(timeZone),
      type: forcedReturnType ?? 'ZonedDateTime',
    }) as MappedTimeValue<TimeType>;
    return getCurrentTimeWithCorrectType;
  };

  const fieldShowsSeconds = state.granularity === 'second';
  const selectedTimeKey = selectedTime === null ? null : timeKey(selectedTime);
  const formatAnnouncement = useRef<() => string>(() => '');
  formatAnnouncement.current = () =>
    selectedTime === null
      ? ''
      : formatSelectedTime(
          selectedTime,
          fieldShowsSeconds,
          selectedTimeAriaLabel,
          locale,
          rest.hourCycle,
        );
  // The text is kept as it was announced, so a later prop change does not
  // announce it again
  const [announcement, setAnnouncement] = useState<{
    timeKey: string;
    text: string;
  } | null>(null);
  useEffect(() => {
    const expected = pendingArrowValue.current;
    pendingArrowValue.current = null;
    // A live region only announces changed text, so other changes empty it.
    // A segment with focus also announces its own new value, so an arrow
    // press while the field has focus can be read twice
    setAnnouncement(
      selectedTimeKey !== null && selectedTimeKey === expected
        ? { timeKey: selectedTimeKey, text: formatAnnouncement.current() }
        : null,
    );
  }, [selectedTimeKey]);
  const arrowButtonAnnouncement =
    announcement?.timeKey === selectedTimeKey ? announcement.text : '';

  const handleOnClickArrowButton = (operation: 'add' | 'subtract') => {
    const newTime =
      selectedTime === null
        ? getCurrentTime()
        : operation === 'add'
        ? (selectedTime.add({
            minutes:
              minuteIncrementForArrowButtons -
              modulo(selectedTime.minute, minuteIncrementForArrowButtons),
          }) as MappedTimeValue<TimeType>)
        : (selectedTime.subtract({
            minutes:
              modulo(selectedTime.minute - 1, minuteIncrementForArrowButtons) +
              1,
          }) as MappedTimeValue<TimeType>);
    pendingArrowValue.current = timeKey(newTime);
    handleOnChange(newTime);
  };

  return (
    <I18nProvider locale={locale}>
      <BaseFormControl
        append={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {append}
            <TimePickerArrowButton
              direction="right"
              disabled={disabled || readOnly}
              aria-label={rightArrowButtonAriaLabel}
              onClick={() => handleOnClickArrowButton('add')}
            />
          </div>
        }
        ariaAlertOnFeedback={ariaAlertOnFeedback}
        feedbackProps={feedbackProps}
        feedbackId={feedbackId}
        aria-describedby={timePickerId + 'description'}
        className={classNames('eds-timepicker', className, {
          'eds-timepicker--disabled': disabled,
          'eds-timepicker--has-tooltip': labelTooltip !== undefined,
          'eds-timepicker--readonly': readOnly,
        })}
        disabled={disabled}
        readOnly={readOnly}
        disableLabelAnimation
        feedback={feedback}
        label={label}
        labelId={id}
        labelProps={{
          ...labelProps,
          'aria-describedby': timePickerId + 'description',
        }}
        labelTooltip={labelTooltip}
        prepend={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <TimePickerArrowButton
              direction="left"
              disabled={disabled || readOnly}
              aria-label={leftArrowButtonAriaLabel}
              onClick={() => handleOnClickArrowButton('subtract')}
            />
            {prepend}
          </div>
        }
        ref={inputRef}
        style={style}
        variant={variant}
      >
        <span
          ref={timeFieldRef}
          {...fieldProps}
          style={{ display: 'contents' }}
        >
          {state.segments.map((segment, i) => (
            <FieldSegment
              segment={segment}
              state={state}
              key={i}
              aria-describedby={describedBy}
            />
          ))}
        </span>
        <VisuallyHidden id={timePickerId + 'description'}>
          {selectedTime !== null
            ? formatSelectedTime(
                selectedTime,
                fieldShowsSeconds,
                selectedTimeAriaLabel,
                locale,
                rest.hourCycle,
              )
            : ''}
        </VisuallyHidden>
        <VisuallyHidden role="status">{arrowButtonAnnouncement}</VisuallyHidden>
      </BaseFormControl>
    </I18nProvider>
  );
};
