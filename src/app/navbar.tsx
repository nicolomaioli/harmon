import { useState } from "react";
import { Menu } from "lucide-react";
import { Link, NavLink } from "react-router";
import { GitHubIcon } from "@/components/github-icon";
import { ThemeSwitcher } from "@/components/theme-switcher/theme-switcher";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { toolLinks } from "./tool-links";

const linkClassName =
  "py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring aria-[current=page]:text-foreground";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b">
      <div className="mx-auto grid min-h-20 max-w-5xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 sm:px-8">
        <Link
          to="/"
          className="w-fit text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-ring"
        >
          Harmon
        </Link>
        <nav aria-label="Tools" className="hidden items-center gap-6 md:flex">
          {toolLinks.map((tool) => (
            <NavLink key={tool.to} to={tool.to} className={linkClassName}>
              {tool.label}
            </NavLink>
          ))}
        </nav>
        <div className="col-start-3 flex items-center justify-end gap-2">
          <Button
            render={
              <a
                href="https://github.com/nicolomaioli/harmon"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
            role="link"
            variant="ghost"
            size="icon"
            className="cursor-pointer"
            aria-label="GitHub repository"
            title="GitHub repository"
          >
            <GitHubIcon aria-hidden="true" />
          </Button>
          <ThemeSwitcher />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="cursor-pointer md:hidden" />}
              aria-label="Open navigation"
            >
              <Menu aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Harmon</SheetTitle>
                <SheetDescription>
                  A collection of tools for learning and composing music.
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 pb-4">
                <NavLink to="/" end className={linkClassName} onClick={() => setMenuOpen(false)}>
                  Home
                </NavLink>
                {toolLinks.map((tool) => (
                  <NavLink
                    key={tool.to}
                    to={tool.to}
                    className={linkClassName}
                    onClick={() => setMenuOpen(false)}
                  >
                    {tool.label}
                  </NavLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
