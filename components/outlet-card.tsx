import { MapPin, Phone, Clock, ExternalLink } from "lucide-react"

interface DeliveryLink {
  label: string
  url: string
}

interface OutletCardProps {
  name: string
  unit: string
  address: string
  phone: string
  phoneDisplay: string
  hours: string
  hoursNote?: string
  mapLink: string
  deliveryLinks: DeliveryLink[]
  note: string
  compact?: boolean
}

export function OutletCard({
  name,
  unit,
  address,
  phone,
  phoneDisplay,
  hours,
  hoursNote,
  mapLink,
  deliveryLinks,
  note,
  compact = false,
}: OutletCardProps) {
  if (compact) {
    return (
      <div className="flex flex-col rounded-lg border border-border bg-card p-5 shadow-sm">
        <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
          {name}
        </h3>
        <p className="mb-3 text-sm text-muted-foreground">{hours}</p>
        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium"
        >
          <MapPin className="h-4 w-4" />
          Get Directions
        </a>
      </div>
    )
  }

  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
      <h3 className="mb-4 font-serif text-xl font-semibold text-foreground md:text-2xl">
        {name}
      </h3>

      <div className="mb-6 space-y-3">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="font-medium text-foreground">{unit}</p>
            <p className="text-sm text-muted-foreground">{address}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 shrink-0 text-primary" />
          <a
            href={`tel:${phone}`}
            className="text-foreground underline-offset-2 hover:underline"
          >
            {phoneDisplay}
          </a>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="font-medium text-foreground">{hours}</p>
            {hoursNote && (
              <p className="text-sm text-muted-foreground">{hoursNote}</p>
            )}
          </div>
        </div>
      </div>

      <p className="mb-6 text-sm text-muted-foreground italic">{note}</p>

      <div className="mt-auto space-y-3">
        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 font-medium"
        >
          <MapPin className="h-4 w-4" />
          Get Directions
        </a>

        <div className="flex flex-wrap gap-2">
          {deliveryLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <ExternalLink className="h-4 w-4" />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
