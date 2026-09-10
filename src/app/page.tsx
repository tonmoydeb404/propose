import { ProposeModal } from "@/components/propose-modal";
import { RevealPreview } from "@/components/reveal-preview";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PenLine, Send, Shuffle } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: PenLine,
    title: "Write the name",
    description:
      "Type who it's for. No account, no email, just the name you keep almost saying.",
  },
  {
    icon: Shuffle,
    title: "We build the moment",
    description:
      "A run of quotes plays out one step at a time, building suspense toward the ask.",
  },
  {
    icon: Send,
    title: "Send the link",
    description:
      "Drop it in a text. They click through the steps and land on the real question.",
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
            Type a name and we&apos;ll turn it into a personal, suspenseful
            reveal link one quote at a time, building to the moment you actually
            mean it.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <ProposeModal />
            <Button
              size="lg"
              variant="secondary"
              nativeButton={false}
              render={<Link href="/dashboard">Build your own page</Link>}
            />
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <RevealPreview />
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
              <p className="text-lg font-bold">Want to write your own?</p>
              <p className="text-sm text-muted-foreground">
                Sign in to write your own steps and final message, add your own
                images, and see it when they reply.
              </p>
            </div>
            <Button
              variant="secondary"
              nativeButton={false}
              render={<Link href="/dashboard">Build your own page</Link>}
            />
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
