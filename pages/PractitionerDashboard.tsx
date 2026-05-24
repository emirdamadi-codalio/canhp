import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

import { Link } from "react-router-dom";

export default function PractitionerDashboard() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[
      { label: "Today Appointments", value: "6" },
      { label: "Pending Requests", value: "2" },
      { label: "Unread Messages", value: "4" },
      ].map((item) => (
      <Card key={item.label} className="shadow-sm">
      <CardHeader><CardTitle className="text-base">{item.label}</CardTitle></CardHeader>
      <CardContent><p className="text-3xl font-semibold text-primary">{item.value}</p></CardContent>
      </Card>
      ))}
      </div>
      <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
      <CardTitle>Today&apos;s Schedule</CardTitle>
      <Badge variant="secondary">3 virtual • 3 in-clinic</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
      <p className="text-sm text-muted-foreground">09:00 - Follow-up with Jordan Lee • 11:00 - New consultation • 14:30 - Therapy session.</p>
      <Button asChild><Link to="/practitioner/schedule">Manage Schedule</Link></Button>
      </CardContent>
      </Card>
      </section>
      );
          )
      </div>
    </div>
  );
}