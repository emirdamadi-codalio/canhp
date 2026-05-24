import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";

export default function PatientAppointments() {
    const [activeTab, setActiveTab] = useState("upcoming");
    const [actionText, setActionText] = useState("");
    const appointments = {
      upcoming: [
        { id: "a1", practitioner: "Dr. Maya Chen", when: "Tue, 11:00 AM" },
        { id: "a2", practitioner: "Aisha Noor", when: "Fri, 2:30 PM" },
      ],
      past: [{ id: "a3", practitioner: "Dr. Luc Tremblay", when: "Mar 15, 10:00 AM" }],
      cancelled: [{ id: "a4", practitioner: "Dr. Sam Patel", when: "Mar 04, 9:00 AM" }],
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
      <TabsList>
      <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
      <TabsTrigger value="past">Past</TabsTrigger>
      <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
      </TabsList>
      {Object.entries(appointments).map(([tab, items]) => (
      <TabsContent key={tab} value={tab}>
      <div className="space-y-3">
      {items.map((item) => (
      <Card key={item.id} className="shadow-sm">
      <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
      <p className="font-medium">{item.practitioner}</p>
      <p className="text-sm text-muted-foreground">{item.when}</p>
      </div>
      <div className="flex items-center gap-2">
      <Badge variant={tab === "cancelled" ? "outline" : "secondary"}>{tab}</Badge>
      {tab === "upcoming" ? (
      <>
      <Button size="sm" variant="outline" onClick={() => setActionText(`Reschedule requested for ${item.practitioner}.`)}>Reschedule</Button>
      <Button size="sm" variant="destructive" onClick={() => setActionText(`Cancellation requested for ${item.practitioner}.`)}>Cancel</Button>
      </>
      ) : (
      <Button size="sm" variant="ghost" onClick={() => setActionText(`Viewing details for ${item.practitioner}.`)}>View Details</Button>
      )}
      </div>
      </CardContent>
      </Card>
      ))}
      </div>
      </TabsContent>
      ))}
      </Tabs>
      {actionText ? <p className="mt-4 text-sm text-muted-foreground">{actionText}</p> : null}
      </section>
      </div>
    </div>
  );
}