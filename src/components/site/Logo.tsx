import { Link } from "@tanstack/react-router";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="Trueway Machinery homepage">
      <img
        src="/logo.png"
        alt="Trueway Machinery logo"
        className={light ? "h-15 w-auto" : "h-15 w-auto"}
      />
    </Link>
  );
}
