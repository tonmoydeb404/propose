import { ProposeModal } from "@/components/propose-modal";
import { ThemeShowcase } from "@/components/theme-showcase";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Palette, PenLine, Send } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Palette,
    title: "Pick a style",
    description:
      "A movie, a love letter, a pile of polaroids. Choose the one that feels like you two.",
  },
  {
    icon: PenLine,
    title: "Say it your way",
    description:
      "Write a few little things and add your photos. You watch it come together as you type.",
  },
  {
    icon: Send,
    title: "Send the link",
    description:
      "They tap through one moment at a time, land on your question, and answer. You'll see it.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden px-4 pt-16 pb-20 text-center sm:pt-24">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-112 w-2xl -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
          <h1 className="text-4xl leading-[1.1] font-extrabold text-balance sm:text-6xl">
            Say what you&apos;re too{" "}
            <span className="inline-block -rotate-2 rounded-2xl bg-primary px-3 text-primary-foreground">
              scared
            </span>{" "}
            to say out loud.
          </h1>

          <p className="max-w-xl text-lg text-balance text-muted-foreground">
            Turn it into a little page they tap through, one sweet moment at a
            time, until they reach your question. No design skills, no code.
            Just what you feel.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/create">Make your page</Link>}
            />
            <ProposeModal variant="secondary" />
          </div>
        </div>

        <div className="relative mx-auto mt-14">
          <ThemeShowcase />
        </div>
      </section>

      <section id="how-it-works" className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
            How it works
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, description }, i) => (
              <Card key={title} className="p-6 gap-0">
                <div className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon className="size-5" />
                </div>
                <p className="mt-5 text-sm font-medium text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-1 text-lg font-bold">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="custom" className="px-4 pb-20">
        <div className="mx-auto max-w-5xl">
          <Card className="flex-row flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <p className="text-lg font-bold">In a hurry?</p>
              <p className="text-sm text-muted-foreground">
                Make a quick link with just their name. We&apos;ll fill it with
                sweet words for you, no account needed.
              </p>
            </div>
            <ProposeModal />
          </Card>
        </div>
      </section>

      <footer className="px-4 pb-12 text-center">
        <p className="text-sm text-muted-foreground">
          made by{" "}
          <a
            href="https://tonmoydeb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            @tonmoydeb
          </a>
        </p>
      </footer>
    </main>
  );
}
