import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

import { Link } from "react-router-dom";

export default function PatientDashboard() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[
      { title: "Upcoming Appointment", value: "1", note: "Next: Tue 11:00" },
      { title: "Unread Messages", value: "3", note: "2 require response" },
      { title: "Profile Completion", value: "85%", note: "Add emergency contact" },
      ].map((card) => (
      <Card key={card.title} className="shadow-sm">
      <CardHeader>
      <CardTitle className="text-base">{card.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
      <p className="text-2xl font-semibold text-primary">{card.value}</p>
      <p className="text-sm text-muted-foreground">{card.note}</p>
      </CardContent>
      </Card>
      ))}
      </div>
      <Card className="shadow-sm">
      <CardContent className="flex flex-wrap items-center gap-3 p-6">
      <Badge variant="secondary">Quick Actions</Badge>
      <Button asChild><Link to="/search">Book New Appointment</Link></Button>
      <Button asChild variant="outline"><Link to="/patient/messages">View Messages</Link></Button>
      <Button asChild variant="ghost"><Link to="/patient/settings">Edit Settings</Link></Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}