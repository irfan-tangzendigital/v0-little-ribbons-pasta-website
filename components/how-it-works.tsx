import { Utensils, Droplets, Plus } from "lucide-react"

const steps = [
  {
    icon: Utensils,
    title: "Pick your pasta",
    description: "Spaghetti, linguine, penne & more",
  },
  {
    icon: Droplets,
    title: "Choose your sauce",
    description: "From creamy to tangy",
  },
  {
    icon: Plus,
    title: "Add toppings & go",
    description: "Proteins and extras",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-secondary/40 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-center font-serif text-2xl font-semibold text-foreground md:text-3xl">
          How It Works
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <step.icon className="h-7 w-7" />
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">
                  {index + 1}
                </span>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
