import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { toolLinks } from "@/app/tool-links";

export function Home() {
  return (
    <div>
      <header className="max-w-xl space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Explore music theory.</h1>
        <p className="text-muted-foreground">
          A collection of tools for learning and composing music.
        </p>
      </header>
      <ul className="mt-12 divide-y border-y">
        {toolLinks.map((tool) => (
          <li
            key={tool.to}
            className="flex flex-col items-start py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div>
              <h2 className="text-lg font-semibold">{tool.label}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{tool.description}</p>
            </div>
            <Button
              render={<Link to={tool.to} />}
              nativeButton={false}
              role="link"
              className="mt-5 sm:mt-0"
              size="lg"
            >
              Open {tool.label.toLowerCase()}
              <ArrowRight aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
