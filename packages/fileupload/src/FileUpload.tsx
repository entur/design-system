import {
  Accept,
  DropEvent,
  DropzoneOptions,
  ErrorCode,
  FileError,
  FileRejection,
  useDropzone,
} from 'react-dropzone';
import React from 'react';
import _attrAccept from 'attr-accept';
import classNames from 'classnames';

import { VisuallyHidden } from '@entur/a11y';
import { DeleteIcon, FileIcon } from '@entur/icons';
import { IconButton } from '@entur/button';
import { Label } from '@entur/typography/legacy';

import './FileUpload.scss';

// CJS/ESM interop, same as react-dropzone does internally
const attrAccept: (file: File, accept: string | string[]) => boolean =
  typeof _attrAccept === 'function'
    ? _attrAccept
    : (_attrAccept as { default: typeof _attrAccept }).default;

type FileUploadProps = Omit<DropzoneOptions, 'accept'> & {
  /** Tekst som vises ved fullført opplasting
   * @default "Opplasting fullført"
   */
  successText?: string;
  /** Tekst som vises om opplasting feilet
   * @default "Feil ved opplasting av fil"
   */
  errorText?: string;
  /** Tekst som vises før man laster opp noe
   * @default "Dra fil eller klikk for å laste opp"
   */
  standbyText?: string;
  /** Boolean for hvis opplastingen feiler.
   * @default false
   */
  errorUpload?: boolean;
  /** Callback for når en fil legges til */
  onDrop?<T extends File>(
    acceptedFiles: T[],
    fileRejections: FileRejection[],
    event: DropEvent,
  ): void;
  /** Callback for når en fil slettes fra lista */
  onDelete?: (file: File) => void;
  /** Hvilke filtyper som skal aksepteres, som MIME-typer og/eller filendelser.
   * F.eks. `".csv"`, `['.json', 'application/json']` eller `{ 'application/json': ['.json'] }`
   */
  accept?: string | string[] | Accept;
  /** Filene som er aktive i komponenten */
  files: File[];
  /** Beskrivende tekst som forklarer feltet */
  label?: string;
  /** Mulighet for å laste opp flere filer */
  multiple?: boolean;
  /**Minste filstørrelse */
  minSize?: number;
  /**Største filstørrelse */
  maxSize?: number;
  /**Tekst som leses opp av skjermleser på søppelbøtte-ikonet
   * @default "Fjern fil"
   */
  removeFileButtonDescription?: string;
  /** Tekst som leses opp av skjermleser når en fil fjernes, etterfulgt av filnavnet
   * @default "Fil fjernet"
   */
  fileRemovedText?: string;
  [key: string]: any;
};

export const FileUpload = ({
  standbyText = 'Dra fil eller klikk for å laste opp',
  errorText = 'Feil ved opplasting av fil',
  successText = 'Opplasting fullført',
  errorUpload = false,
  onDrop,
  onDelete = file => console.log(file),
  accept = '',
  files = [],
  label,
  removeFileButtonDescription = 'Fjern fil',
  fileRemovedText = 'Fil fjernet',
  style,
  validator,
  ...rest
}: FileUploadProps) => {
  // Validate file type ourselves: react-dropzone's own `accept` warns on extension-only values
  const acceptList = toAcceptList(accept);
  const validateFile = (file: File): FileError | FileError[] | null => {
    const errors: FileError[] = [];
    if (
      file.type !== 'application/x-moz-file' &&
      !attrAccept(file, acceptList)
    ) {
      errors.push(getInvalidTypeError(accept, acceptList));
    }
    const custom = validator?.(file);
    if (custom) errors.push(...(Array.isArray(custom) ? custom : [custom]));
    return errors.length > 0 ? errors : null;
  };

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop: (acceptedFiles, fileRejections, event) => {
        if (acceptedFiles.length > 0)
          pendingAction.current = { type: 'upload', files: acceptedFiles };
        onDrop?.(acceptedFiles, fileRejections, event);
      },
      validator: validateFile,
      ...rest,
    });

  const success = files.length > 0;

  const wrapperRef = React.useRef<HTMLDivElement>(null);
  // Only the files the user dropped or removed are announced, not a form reset or a server refresh
  const pendingAction = React.useRef<
    | { type: 'upload'; files: File[] }
    | { type: 'remove'; file: File; index: number }
    | null
  >(null);
  const previousFiles = React.useRef(files);
  const [uploadAnnouncement, setUploadAnnouncement] = React.useState('');

  React.useEffect(() => {
    const previous = previousFiles.current;
    previousFiles.current = files;
    const added = files.filter(file => !previous.includes(file));
    const removed = previous.filter(file => !files.includes(file));
    // A consumer may update files later, for example after uploading to a server
    if (added.length === 0 && removed.length === 0) return;

    const pending = pendingAction.current;
    pendingAction.current = null;
    // Matched on name and size too, since a consumer may add new File objects
    const uploaded =
      pending?.type === 'upload'
        ? added.filter(file =>
            pending.files.some(
              dropped =>
                dropped === file ||
                (dropped.name === file.name && dropped.size === file.size),
            ),
          )
        : [];
    const removedByUser =
      pending?.type === 'remove' && removed.includes(pending.file)
        ? pending
        : null;
    if (uploaded.length > 0) {
      setUploadAnnouncement(
        `${successText}: ${uploaded.map(file => file.name).join(', ')}`,
      );
    } else if (removedByUser) {
      setUploadAnnouncement(`${fileRemovedText}: ${removedByUser.file.name}`);
    } else {
      // Cleared silently, so the same file name is announced again on the next upload
      setUploadAnnouncement('');
    }

    if (!removedByUser) return;
    const deletedIndex = removedByUser.index;
    // Leaves focus alone when the user has moved it somewhere else
    if (document.activeElement !== document.body) return;
    // The next file's remove button, or the upload trigger when no files are left
    const removeButtons = wrapperRef.current?.querySelectorAll<HTMLElement>(
      '.eds-file-upload__file-list button',
    );
    const nextButton =
      removeButtons?.[Math.min(deletedIndex, removeButtons.length - 1)];
    (
      nextButton ??
      wrapperRef.current?.querySelector<HTMLElement>('.eds-file-upload__input')
    )?.focus();
  }, [files, successText, fileRemovedText]);

  return (
    <div className="eds-file-upload__wrapper" style={style} ref={wrapperRef}>
      <div
        className="eds-file-upload__input"
        {...getRootProps({ role: 'button' })}
      >
        {label && <Label style={{ display: 'flex' }}>{label}</Label>}
        {/* Users reach the upload through role="button"; the input is only clicked from code */}
        <input
          {...getInputProps({ accept: acceptList.join(',') })}
          tabIndex={-1}
          aria-hidden="true"
        />
        <span
          className={classNames(
            'eds-file-upload__dropzone',
            {
              'eds-file-upload__dropzone--success': success && !errorUpload,
            },
            { 'eds-file-upload__dropzone--active': isDragActive },
            // react-dropzone 14 keeps isDragReject after drop; only show it while dragging
            {
              'eds-file-upload__dropzone--reject': isDragActive && isDragReject,
            },
            { 'eds-file-upload__dropzone--error': errorUpload },
          )}
        >
          {errorUpload ? errorText : success ? successText : standbyText}
        </span>
      </div>
      {/* Live regions sit outside role="button", whose children are presentational */}
      <VisuallyHidden role="status">{uploadAnnouncement}</VisuallyHidden>
      <VisuallyHidden role="alert">
        {errorUpload ? errorText : ''}
      </VisuallyHidden>
      <div className="eds-file-upload__file-list">
        {files.map((file, index) => (
          <div className="eds-file-upload__file-name" key={index}>
            <FileIcon
              aria-hidden="true"
              className="eds-file-upload__file-name-icon"
            />
            <span className="eds-field-upload__file-name-path">
              {file.name} - {convertSizeToHuman(file.size)}{' '}
            </span>
            <IconButton
              // Safari does not focus a clicked button, also not with VoiceOver, so focus is recovered either way
              onClick={() => {
                pendingAction.current = { type: 'remove', file, index };
                onDelete(file);
              }}
              type="button"
              aria-label={`${removeFileButtonDescription}, ${file.name}`}
            >
              <DeleteIcon aria-hidden="true" />
            </IconButton>
          </div>
        ))}
      </div>
    </div>
  );
};

function toAcceptList(accept: FileUploadProps['accept']): string[] {
  if (!accept) return [];
  if (typeof accept === 'string') return accept.split(',');
  if (Array.isArray(accept)) return accept;
  return Object.entries(accept).flatMap(([mimeType, exts]) => [
    mimeType,
    ...exts,
  ]);
}

// Same code and message as react-dropzone 11
function getInvalidTypeError(
  accept: FileUploadProps['accept'],
  acceptList: string[],
): FileError {
  let suffix = `one of ${acceptList.join(', ')}`;
  if (typeof accept === 'string') suffix = accept;
  else if (acceptList.length === 1) suffix = acceptList[0];
  return {
    code: ErrorCode.FileInvalidType,
    message: `File type must be ${suffix}`,
  };
}

function convertSizeToHuman(size: number) {
  if (size < 1000) {
    return size + 'bytes;';
  } else if (size < 1000000) {
    return `${size / 1000}  KB`;
  } else {
    return `${(size / 1000000).toPrecision(4)} MB`;
  }
}
