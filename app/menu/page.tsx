import type { Metadata } from "next"
import { ExternalLink } from "lucide-react"
import { HowItWorks } from "@/components/how-it-works"

export const metadata: Metadata = {
  title: "Menu | Little Ribbons Pasta Co.",
  description:
    "Build your own pasta bowl. Choose your shape, sauce, and toppings. Prices starting from $5.",
}

const pastaShapes = [
  { name: "Spaghetti", note: "Classic strands, perfect with any sauce" },
  { name: "Linguine", note: "Flat and silky, holds sauce well" },
  { name: "Penne", note: "Tube-shaped, great for chunky sauces" },
  { name: "Fusilli", note: "Spirals that trap every drop of sauce" },
  { name: "Farfalle", note: "Bow-ties, fun and versatile" },
]

const sauces = [
  {
    name: "Pink Sauce",
    note: "Creamy tomato fusion",
    price: "$6.50",
    badge: "Fan Favourite",
  },
  {
    name: "Aglio e Olio",
    note: "Garlic, olive oil, chilli flakes",
    price: "$5.00",
  },
  {
    name: "Carbonara",
    note: "Egg, parmesan, black pepper",
    price: "$6.00",
  },
  {
    name: "Bolognese",
    note: "Hearty meat sauce, slow-cooked",
    price: "$6.50",
  },
  {
    name: "Alfredo",
    note: "Rich and creamy parmesan",
    price: "$6.00",
  },
  {
    name: "Pesto",
    note: "Fresh basil and pine nuts",
    price: "$6.50",
  },
]

const toppings = {
  proteins: [
    { name: "Chorizo", price: "$2.50" },
    { name: "Chicken", price: "$2.00" },
    { name: "Smoked Duck", price: "$3.00" },
    { name: "Pork Bits", price: "$2.00" },
  ],
  extras: [
    { name: "Mushrooms", price: "$1.50" },
    { name: "Extra Cheese", price: "$1.50" },
  ],
}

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

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[60vh] items-center justify-center bg-secondary/30 pt-16">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Build your bowl.
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            Every bowl starts with a base. You call the rest.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Step 1: Pasta Shapes */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
              1
            </span>
            <h2 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">
              Pick Your Pasta
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pastaShapes.map((shape) => (
              <div
                key={shape.name}
                className="flex flex-col rounded-lg border border-border bg-card p-5 transition-shadow hover:shadow-md"
              >
                {/* Placeholder for pasta shape image */}
                <div className="mb-4 flex h-24 items-center justify-center rounded-md bg-secondary/50">
                  <span className="text-xs text-muted-foreground">
                    [PHOTO: {shape.name}]
                  </span>
                </div>
                <h3 className="mb-1 font-serif text-lg font-semibold text-foreground">
                  {shape.name}
                </h3>
                <p className="text-sm text-muted-foreground">{shape.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step 2: Sauces */}
      <section className="bg-secondary/20 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
              2
            </span>
            <h2 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">
              Choose Your Sauce
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sauces.map((sauce) => (
              <div
                key={sauce.name}
                className="relative flex flex-col rounded-lg border border-border bg-card p-5 transition-shadow hover:shadow-md"
              >
                {sauce.badge && (
                  <span className="absolute -top-3 right-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {sauce.badge}
                  </span>
                )}
                <h3 className="mb-1 font-serif text-lg font-semibold text-foreground">
                  {sauce.name}
                </h3>
                <p className="mb-3 flex-1 text-sm text-muted-foreground">
                  {sauce.note}
                </p>
                <p className="font-semibold text-primary">{sauce.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step 3: Toppings */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
              3
            </span>
            <h2 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">
              Add Toppings
            </h2>
          </div>

          <p className="mb-8 text-muted-foreground">
            Base bowl is pasta + sauce. Toppings priced separately.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Proteins */}
            <div>
              <h3 className="mb-4 font-serif text-xl font-semibold text-foreground">
                Proteins
              </h3>
              <div className="flex flex-wrap gap-3">
                {toppings.proteins.map((topping) => (
                  <div
                    key={topping.name}
                    className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2"
                  >
                    <span className="font-medium text-foreground">
                      {topping.name}
                    </span>
                    <span className="text-sm text-primary">{topping.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div>
              <h3 className="mb-4 font-serif text-xl font-semibold text-foreground">
                Extras
              </h3>
              <div className="flex flex-wrap gap-3">
                {toppings.extras.map((topping) => (
                  <div
                    key={topping.name}
                    className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2"
                  >
                    <span className="font-medium text-foreground">
                      {topping.name}
                    </span>
                    <span className="text-sm text-primary">{topping.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Drinks - Collapsed */}
      <section className="border-t border-border bg-secondary/20 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 font-serif text-xl font-semibold text-foreground">
            Drinks
          </h2>
          <p className="text-sm text-muted-foreground">
            Soft drinks and beverages available at the kiosk. Check in-store for
            options.
          </p>
        </div>
      </section>

      {/* Order Online CTA */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center font-serif text-2xl font-semibold text-foreground md:text-3xl">
            Order Online
          </h2>
          <p className="mb-10 text-center text-muted-foreground">
            {"Can't make it in? Get it delivered."}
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

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Prefer to walk in? No app needed.
          </p>
        </div>
      </section>

      {/* Allergen Note */}
      <section className="border-t border-border bg-secondary/30 py-8">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Contains pork. Not halal. For allergen enquiries,{" "}
            <a
              href="https://ig.me/m/littleribbonspastaco"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              DM us on Instagram
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}
