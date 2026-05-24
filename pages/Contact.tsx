import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [statusText, setStatusText] = useState("");
    const handleSubmit = (event: { preventDefault: () => void }) => {
      event.preventDefault();
      setStatusText("Message sent. Our team will contact you shortly.");
      setForm({ name: "", email: "", subject: "", message: "" });
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Contact Us</CardTitle>
      </CardHeader>
      <CardContent>
      <form className="space-y-4" onSubmit={handleSubmit}>
      <Input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} placeholder="Name" />
      <Input type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} placeholder="Email" />
      <Input value={form.subject} onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))} placeholder="Subject" />
      <Textarea value={form.message} onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))} rows={6} placeholder="Message" />
      <div className="flex items-center gap-3">
      <Button type="submit">Send Message</Button>
      {statusText ? <p className="text-sm text-muted-foreground">{statusText}</p> : null}
      </div>
      </form>
      </CardContent>
      </Card>
      <Card className="h-fit shadow-sm">
      <CardContent className="space-y-3 p-6">
      <Badge variant="secondary">Support</Badge>
      <p className="text-sm text-muted-foreground">Email: support@chpm.ca</p>
      <p className="text-sm text-muted-foreground">Hours: Mon-Fri 9:00-17:00 ET</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}