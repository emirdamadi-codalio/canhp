import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

export default function PractitionerDetail() {
    const { id } = useParams();
    const [notice, setNotice] = useState("");
    const practitioner = useMemo(() => ({
      name: id === "2" ? "Dr. Luc Tremblay" : "Dr. Maya Chen",
      specialty: id === "2" ? "Mental Health" : "Family Medicine",
      location: id === "2" ? "Montreal, QC" : "Toronto, ON",
      language: id === "2" ? "French" : "English",
      status: "Verified",
    }), [id]);
    const initials = practitioner.name
      .split(" ")
      .map((part) => part[0])
      .join("");
    const slots = ["Mon 09:00", "Mon 14:30", "Tue 11:00", "Wed 15:00"];
    const [selectedSlot, setSelectedSlot] = useState("");
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Card className="shadow-sm">
      <CardContent className="flex flex-col gap-6 p-6 md:flex-row md:items-start md:justify-between">
      <div className="flex items-start gap-4">
      <Avatar className="h-14 w-14">
      <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="space-y-2">
      <h1 className="text-2xl font-semibold">{practitioner.name}</h1>
      <p className="text-sm text-muted-foreground">{practitioner.specialty} • {practitioner.location}</p>
      <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">{practitioner.language}</Badge>
      <Badge>{practitioner.status}</Badge>
      </div>
      </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
      <Button onClick={() => setNotice("Appointment flow started.")}>Book Appointment</Button>
      <Button variant="outline" onClick={() => setNotice("Secure message composer opened.")}>Send Message</Button>
      </div>
      </CardContent>
      </Card>
      {notice ? <p className="mt-3 text-sm text-muted-foreground">{notice}</p> : null}
      </section>
      );
          )
  <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Services & Qualifications</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">Primary care consultations</Badge>
      <Badge variant="secondary">Chronic condition follow-up</Badge>
      <Badge variant="secondary">Preventive care planning</Badge>
      </div>
      <p className="text-sm text-muted-foreground">Licensed in Ontario, 12+ years of clinical experience, and virtual appointments available.</p>
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Availability</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
      {slots.map((slot) => (
      <Button key={slot} variant={selectedSlot === slot ? "default" : "outline"} onClick={() => setSelectedSlot(slot)}>{slot}</Button>
      ))}
      </div>
      <p className="text-sm text-muted-foreground">{selectedSlot ? `Selected time block: ${selectedSlot}` : "Select a time block to continue booking."}</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}