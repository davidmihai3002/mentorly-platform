import { FileBadgeIcon } from 'lucide-react'
import { useId, type Ref } from 'react'
import { CREDENTIAL_ACCEPT } from '../constants'

type CertificatesFieldProps = {
  label: string
  fileNames: readonly string[]
  onSelect: (files: File[]) => void
  inputRef?: Ref<HTMLInputElement>
  describedById?: string
}

export function CertificatesField({
  label,
  fileNames,
  onSelect,
  inputRef,
  describedById,
}: CertificatesFieldProps) {
  const inputId = useId()
  const count = fileNames.length

  return (
    <div className="border-t border-border pt-2.5">
      <label
        htmlFor={inputId}
        className="flex cursor-pointer items-center justify-between gap-2 text-xs text-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring"
      >
        <span className="flex items-center gap-2">
          <FileBadgeIcon aria-hidden="true" className="size-4" />
          {label}
          {count > 0 && <span className="font-semibold text-primary">({count})</span>}
        </span>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          multiple
          accept={CREDENTIAL_ACCEPT}
          aria-describedby={describedById}
          className="sr-only"
          onChange={(event) => {
            onSelect(Array.from(event.target.files ?? []))
            event.currentTarget.value = ''
          }}
        />
      </label>
      {count > 0 && (
        <ul role="list" aria-label={label} className="mt-1.5 space-y-1 pl-6">
          {fileNames.map((name, index) => (
            <li
              key={`${name}-${index}`}
              title={name}
              className="truncate text-[11px] text-muted-foreground"
            >
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
