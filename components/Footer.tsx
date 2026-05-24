import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export default function Footer() {
  return (
    <footer className="mt-auto border-t bg-card/50">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 text-sm text-muted-foreground md:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="font-medium text-foreground">Platform</p>
            <div className="flex flex-col items-start gap-1">
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground"><Link to="/search">Search</Link></Button>
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground"><Link to="/about">About</Link></Button>
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground"><Link to="/faq">FAQ</Link></Button>
            </div>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-foreground">Support</p>
            <div className="flex flex-col items-start gap-1">
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground"><Link to="/contact">Contact</Link></Button>
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground"><Link to="/login">Login</Link></Button>
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground"><Link to="/register">Register</Link></Button>
            </div>
          </div>
        </div>
        <Separator />
        <p>© Canadian Health Practitioner Marketplace</p>
      </div>
    </footer>
  );
}