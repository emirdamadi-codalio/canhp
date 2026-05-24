import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";

export default function PractitionerSettings() {
    const [form, setForm] = useState({
      fullName: "Dr. Maya Chen",
      license: "ON-28912",
      specialty: "family-medicine",
      languages: "English, Mandarin",
      bio: "Family physician focused on preventive and virtual care.",
    });
    const [statusText, setStatusText] = useState("");
    const handleSubmit = (event: any) => {
      event.preventDefault();
      setStatusText("Profile updated successfully.");
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Update Professional Profile</CardTitle>
      </CardHeader>
      <CardContent>
      <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Input value={form.fullName} onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))} placeholder="Full name" />
      <Input value={form.license} onChange={(event) => setForm((prev) => ({ ...prev, license: event.target.value }))} placeholder="License number" />
      <Select value={form.specialty} onValueChange={(value) => setForm((prev) => ({ ...prev, specialty: value }))}>
      <SelectTrigger><SelectValue placeholder="Specialty" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="family-medicine">Family Medicine</SelectItem>
      <SelectItem value="mental-health">Mental Health</SelectItem>
      <SelectItem value="physiotherapy">Physiotherapy</SelectItem>
      </SelectContent>
      </Select>
      <Input value={form.languages} onChange={(event) => setForm((prev) => ({ ...prev, languages: event.target.value }))} placeholder="Languages" />
      </div>
      <Textarea rows={5} value={form.bio} onChange={(event) => setForm((prev) => ({ ...prev, bio: event.target.value }))} placeholder="Professional bio" />
      <div className="flex items-center gap-3">
      <Button type="submit">Save Profile</Button>
      <Badge variant="secondary">Verified practitioner</Badge>
      </div>
      {statusText ? <p className="text-sm text-muted-foreground">{statusText}</p> : null}
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}