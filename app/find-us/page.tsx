import type { Metadata } from "next"
import { ExternalLink } from "lucide-react"
import { OutletCard } from "@/components/outlet-card"

export const metadata: Metadata = {
  title: "Find Us | Little Ribbons Pasta Co.",
  description:
    "Visit Little Ribbons Pasta Co. at Funan or Pasir Ris Mall. Get directions, opening hours, and delivery options.",
}

const outlets = [
  {
    name: "Little Ribbons Pasta Co. — Funan",
    unit: "#B2-K11",
    address: "107 North Bridge Road, Funan, Singapore 179105",
    phone: "+6591776762",
    phoneDisplay: "+65 9177 6762",
    hours: "Mon–Sun 12:00 – 20:45",
    mapLink:
      "https://maps.google.com/?q=107+North+Bridge+Road+B2+K11+Funan+Singapore+179105",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8!2d103.85!3d1.29!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sFunan!5e0!3m2!1sen!2ssg!4v1600000000000",
    deliveryLinks: [
      {
        label: "Order on Foodpanda",
        url: "https://www.foodpanda.sg/restaurant/enao/little-ribbons-pasta-co-funan-mall",
      },
    ],
    note: "In the basement of Funan. Perfect for a CBD lunch run.",
  },
  {
    name: "Little Ribbons Pasta Co. — Pasir Ris Mall",
    unit: "#B1-K12",
    address: "7 Pasir Ris Central, Pasir Ris Mall, Singapore 519612",
    phone: "+6562352995",
    phoneDisplay: "+65 6235 2995",
    hours: "Opens 11:00",
    hoursNote: "Full hours to be confirmed",
    mapLink: "https://maps.google.com/?cid=1644941836915705172",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7!2d103.95!3d1.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPasir+Ris+Mall!5e0!3m2!1sen!2ssg!4v1600000000000",
    deliveryLinks: [
      {
        label: "Order on Foodpanda",
        url: "https://www.foodpanda.sg/restaurant/qstw/little-ribbons-pasta-co-pasir-ris-mall",
      },
      {
        label: "Order on Deliveroo",
        url: "https://deliveroo.com.sg/menu/singapore/sungei-kadut/little-ribbons-pasta-co-pasir-ris-mall",
      },
    ],
    note: "Basement 1 kiosk. Grab and go — great with the family.",
  },
]

const deliveryOptions = [
  {
    outlet: "Funan",
    links: [
      {
        label: "Foodpanda",
        url: "https://www.foodpanda.sg/restaurant/enao/little-ribbons-pasta-co-funan-mall",
      },
    ],
  },
  {
    outlet: "Pasir Ris Mall",
    links: [
      {
        label: "Foodpanda",
        url: "https://www.foodpanda.sg/restaurant/qstw/little-ribbons-pasta-co-pasir-ris-mall",
      },
      {
        label: "Deliveroo",
        url: "https://deliveroo.com.sg/menu/singapore/sungei-kadut/little-ribbons-pasta-co-pasir-ris-mall",
      },
    ],
  },
]

export default function FindUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[40vh] items-center justify-center bg-secondary/30 pt-16">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Come find us.
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            Two spots in Singapore. Both inside a mall, easy to reach.
          </p>
        </div>
      </section>

      {/* Outlet Cards */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {outlets.map((outlet) => (
              <div key={outlet.name} className="flex flex-col gap-6">
                <OutletCard {...outlet} />

                {/* Static Map Embed */}
                <div className="overflow-hidden rounded-xl border border-border">
                  <iframe
                    src={outlet.mapEmbed}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map to ${outlet.name}`}
                    className="grayscale-[30%]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Options */}
      <section className="bg-secondary/30 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center font-serif text-2xl font-semibold text-foreground md:text-3xl">
            {"Can't make it in?"}
          </h2>
          <p className="mb-10 text-center text-muted-foreground">
            Order delivery instead.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {deliveryOptions.map((option) => (
              <div
                key={option.outlet}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h3 className="mb-4 font-serif text-lg font-semibold text-foreground">
                  {option.outlet}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {option.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-button inline-flex items-center gap-2 rounded-md px-5 py-2.5 font-medium"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Strip */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center font-serif text-2xl font-semibold text-foreground md:text-3xl">
            Follow us for daily specials
          </h2>
          <p className="mb-10 text-center">
            <a
              href="https://www.instagram.com/littleribbonspastaco/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              @littleribbonspastaco
            </a>
          </p>

          {/* Static Instagram Grid Placeholder */}
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-lg bg-secondary/50"
              >
                <span className="text-xs text-muted-foreground">
                  [INSTAGRAM PHOTO {i}]
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://www.instagram.com/littleribbonspastaco/"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button inline-flex items-center gap-2 rounded-md px-6 py-3 font-medium"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                  clipRule="evenodd"
                />
              </svg>
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
