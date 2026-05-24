import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
    const [form, setForm] = useState({
      name: "",
      email: "",
      role: "patient",
      password: "",
      confirmPassword: "",
    });
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [message, setMessage] = useState("");
    const handleSubmit = (event: any) => {
      event.preventDefault();
      if (!acceptTerms) {
        setMessage("Please accept the terms to continue.");
        return;
      }
      if (form.password !== form.confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }
      setMessage(`Account created for ${form.name || "new user"} as ${form.role}.`);
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10 md:px-6 min-w-0">
          <section className="flex w-full justify-center">
      <Card className="w-full max-w-xl shadow-sm">
      <CardHeader>
      <CardTitle>Create your account</CardTitle>
      <CardDescription>Choose your role and enter your details to continue.</CardDescription>
      </CardHeader>
      <CardContent>
      <form className="space-y-4" onSubmit={handleSubmit}>
      <Input placeholder="Full name" value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} />
      <Input type="email" placeholder="Email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
      <Select value={form.role} onValueChange={(value) => setForm((prev) => ({ ...prev, role: value }))}>
      <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="patient">Patient</SelectItem>
      <SelectItem value="practitioner">Practitioner</SelectItem>
      </SelectContent>
      </Select>
      <Input type="password" placeholder="Password" value={form.password} onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))} />
      <Input type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={(event) => setForm((prev) => ({ ...prev, confirmPassword: event.target.value }))} />
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
      <Checkbox checked={acceptTerms} onCheckedChange={(checked) => setAcceptTerms(Boolean(checked))} />
      I agree to the platform terms and privacy policy.
      </label>
      <Button className="w-full" type="submit">Create Account</Button>
      {message ? <p className="text-center text-sm text-muted-foreground">{message}</p> : null}
      <p className="text-center text-sm text-muted-foreground">Already have an account? <Link className="text-primary hover:underline" to="/login">Login</Link></p>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}