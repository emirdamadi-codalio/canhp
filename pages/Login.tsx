import { useState, type FormEvent } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

import { Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const onSubmit = (event: FormEvent) => {
      event.preventDefault();
      window.alert(`Logged in as ${email}`);
    };
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6 py-8">
          <section className="mx-auto w-full max-w-md">
      <Card>
      <CardHeader>
      <CardTitle>Welcome back</CardTitle>
      <CardDescription>Log in to manage appointments and messages.</CardDescription>
      </CardHeader>
      <CardContent>
      <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <Button className="w-full" type="submit">Login</Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
      Need an account? <Link to="/register" className="text-primary underline">Register</Link>
      </p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}