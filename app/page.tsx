import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"
import { HowItWorks } from "@/components/how-it-works"
import { OutletCard } from "@/components/outlet-card"

const bestsellers = [
  {
    name: "Pink Sauce Linguine",
    description: "Creamy tomato fusion — our most-loved bowl",
    price: "from $6.50",
    badge: "Fan Favourite",
  },
  {
    name: "Aglio e Olio",
    description: "Garlic, olive oil, chilli — simple perfection",
    price: "from $5.00",
  },
  {
    name: "Carbonara",
    description: "Egg, parmesan, black pepper — rich and silky",
    price: "from $6.00",
  },
]

const reviews = [
  {
    quote: "My new go-to… piping hot and delicious!",
    author: "Gustav S.",
    platform: "Google",
    rating: 5,
  },
  {
    quote: "Fast service and easy to collect!",
    author: "ClassPass User",
    platform: "ClassPass",
  },
  {
    quote: "Super wallet-friendly — base prices under $10.",
    author: "Eatbook.sg",
    platform: "Eatbook",
  },
]

const outlets = {
  funan: {
    name: "Funan",
    unit: "#B2-K11",
    address: "107 North Bridge Road, Funan, Singapore 179105",
    phone: "+6591776762",
    phoneDisplay: "+65 9177 6762",
    hours: "Mon–Sun 12:00 – 20:45",
    mapLink:
      "https://maps.google.com/?q=107+North+Bridge+Road+B2+K11+Funan+Singapore+179105",
    deliveryLinks: [
      {
        label: "Foodpanda",
        url: "https://www.foodpanda.sg/restaurant/enao/little-ribbons-pasta-co-funan-mall",
      },
    ],
    note: "In the basement of Funan. Perfect for a CBD lunch run.",
  },
  pasirRis: {
    name: "Pasir Ris Mall",
    unit: "#B1-K12",
    address: "7 Pasir Ris Central, Pasir Ris Mall, Singapore 519612",
    phone: "+6562352995",
    phoneDisplay: "+65 6235 2995",
    hours: "Opens 11:00",
    hoursNote: "Full hours TBC",
    mapLink: "https://maps.google.com/?cid=1644941836915705172",
    deliveryLinks: [
      {
        label: "Foodpanda",
        url: "https://www.foodpanda.sg/restaurant/qstw/little-ribbons-pasta-co-pasir-ris-mall",
      },
      {
        label: "Deliveroo",
        url: "https://deliveroo.com.sg/menu/singapore/sungei-kadut/little-ribbons-pasta-co-pasir-ris-mall",
      },
    ],
    note: "Basement 1 kiosk. Grab and go — great with the family.",
  },
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] items-center justify-center bg-secondary/30 pt-16">
        {/* Hero Background - Placeholder for real food photo */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/60 to-secondary/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        </div>

        {/* Placeholder Marker for Hero Image */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <div className="flex flex-col items-center gap-4 rounded-lg border-2 border-dashed border-foreground/30 p-12">
            <span className="text-center text-sm font-medium text-foreground/50">
              [HERO IMAGE PLACEHOLDER]
            </span>
            <span className="text-center text-xs text-foreground/40">
              Pink sauce linguine with chorizo
            </span>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center">
          <h1 className="mb-6 text-balance font-serif text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Your pasta. Your way.
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Piping hot, ready in minutes. Pick your shape, sauce & toppings — from $5.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/menu"
              className="cta-button inline-flex items-center gap-2 rounded-md px-8 py-4 text-lg font-semibold shadow-lg transition-transform hover:scale-105"
            >
              See the Menu
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/find-us"
              className="inline-flex items-center gap-2 rounded-md border-2 border-foreground/20 bg-background/80 px-8 py-4 text-lg font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-primary"
            >
              Find Us
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Bestsellers */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center font-serif text-2xl font-semibold text-foreground md:text-3xl">
            Crowd Favourites
          </h2>
          <p className="mb-10 text-center text-muted-foreground">
            Not sure where to start? These are the go-tos.
          </p>

          <div className="flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
            {bestsellers.map((item) => (
              <div
                key={item.name}
                className="relative flex min-w-[280px] flex-col rounded-xl border border-border bg-card p-6 shadow-sm md:min-w-0"
              >
                {item.badge && (
                  <span className="absolute -top-3 left-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {item.badge}
                  </span>
                )}

                {/* Placeholder for dish photo */}
                <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-secondary/50">
                  <span className="text-xs text-muted-foreground">
                    [PHOTO: {item.name}]
                  </span>
                </div>

                <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
                  {item.name}
                </h3>
                <p className="mb-4 flex-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
                <p className="font-medium text-primary">{item.price}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
            >
              See full menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-10 text-center font-serif text-2xl font-semibold text-foreground md:text-3xl">
            What People Are Saying
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                {review.rating && (
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                )}
                <blockquote className="mb-4 flex-1 text-lg text-foreground">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">{review.author}</span>
                  <span className="mx-2">·</span>
                  <span>{review.platform}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outlet Teaser */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center font-serif text-2xl font-semibold text-foreground md:text-3xl">
            Come Find Us
          </h2>
          <p className="mb-10 text-center text-muted-foreground">
            Two spots in Singapore. Both inside a mall, easy to reach.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <OutletCard {...outlets.funan} compact />
            <OutletCard {...outlets.pasirRis} compact />
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/find-us"
              className="inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
            >
              Full outlet details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
