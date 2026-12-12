import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="no-print mt-16 border-t border-border bg-card">
      <div className="container-app grid gap-8 py-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Encuentra servicios para tu mascota con información clara y gestiona tus solicitudes
            desde una sola plataforma.
          </p>
        </div>
        <div className="md:col-span-6">
          <h2 className="text-sm font-semibold">Plataforma</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/explorar" className="hover:text-primary">
                Explorar servicios
              </Link>
            </li>
            <li>
              <Link to="/registro" className="hover:text-primary">
                Crear cuenta
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-primary">
                Iniciar sesión
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
