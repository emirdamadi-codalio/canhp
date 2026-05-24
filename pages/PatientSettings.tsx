import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

import { useState } from "react";

export default function PatientSettings() {
    const [form, setForm] = useState({
      fullName: "Jordan Lee",
      phone: "",
      email: "jordan@example.com",
      notification: "email",
    });
    const [statusText, setStatusText] = useState("");
    const handleSubmit = (event: any) => {
      event.preventDefault();
      setStatusText("Profile settings saved.");
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Patient Settings</CardTitle>
      </CardHeader>
      <CardContent>
      <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
      <Input value={form.fullName} onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))} placeholder="Full name" />
      <Input value={form.phone} onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))} placeholder="Phone number" />
      <Input type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} placeholder="Email" />
      <Select value={form.notification} onValueChange={(value) => setForm((prev) => ({ ...prev, notification: value }))}>
      <SelectTrigger><SelectValue placeholder="Notification preference" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="email">Email</SelectItem>
      <SelectItem value="sms">SMS</SelectItem>
      <SelectItem value="both">Email + SMS</SelectItem>
      </SelectContent>
      </Select>
      <div className="md:col-span-2 flex items-center gap-3">
      <Button type="submit">Save Changes</Button>
      {statusText ? <p className="text-sm text-muted-foreground">{statusText}</p> : null}
      </div>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}