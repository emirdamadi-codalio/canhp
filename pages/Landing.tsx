import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

import { HeartHandshake, MessageCircleMore, SearchCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md">
      <CardContent className="space-y-6 p-8 md:p-12">
      <div className="flex flex-wrap gap-2">
      <Badge className="bg-primary-foreground/15 text-primary-foreground">Verified profiles</Badge>
      <Badge className="bg-primary-foreground/15 text-primary-foreground">Secure messaging</Badge>
      <Badge className="bg-primary-foreground/15 text-primary-foreground">Online booking</Badge>
      </div>
      <div className="max-w-3xl space-y-3">
      <h1 className="text-3xl font-bold tracking-tight md:text-5xl">Find Trusted Health Practitioners Across Canada</h1>
      <p className="text-base text-primary-foreground/90 md:text-lg">Search verified specialists, compare availability, and book appointments with confidence.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
      <Button asChild size="lg" variant="secondary">
      <Link to="/search">Find a Practitioner</Link>
      </Button>
      <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
      <Link to="/register">Join as Practitioner</Link>
      </Button>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
  {[
  { label: "Verified Practitioners", value: "1,200+" },
  { label: "Appointments Booked", value: "35,000+" },
  { label: "Patient Satisfaction", value: "4.8/5" },
  ].map((item) => (
  <Card key={item.label} className="shadow-sm">
  <CardHeader>
  <CardTitle className="text-3xl text-primary">{item.value}</CardTitle>
  </CardHeader>
  <CardContent>
  <p className="text-sm text-muted-foreground">{item.label}</p>
  </CardContent>
  </Card>
  ))}
  </section>
  <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {[
      {
      title: "Advanced Search Filters",
      description: "Find by specialty, language, location, and availability.",
      icon: SearchCheck,
      },
      {
      title: "Easy Booking",
      description: "Book, reschedule, or cancel in a few clicks.",
      icon: HeartHandshake,
      },
      {
      title: "Secure Messaging",
      description: "Communicate safely with your care provider.",
      icon: MessageCircleMore,
      },
      ].map((feature) => {
      const Icon = feature.icon;
      return (
      <Card key={feature.title} className="shadow-sm">
      <CardHeader className="space-y-3">
      <Icon className="h-5 w-5 text-primary" />
      <CardTitle>{feature.title}</CardTitle>
      <CardDescription>{feature.description}</CardDescription>
      </CardHeader>
      </Card>
      );
      })}
      </section>
  <section className="w-full">
      <Card className="border-primary/30 shadow-sm">
      <CardContent className="flex flex-col items-center gap-4 p-8 text-center md:p-10">
      <h2 className="text-2xl font-semibold">Ready to book your care?</h2>
      <p className="max-w-2xl text-muted-foreground">Start your search and connect with the right practitioner today.</p>
      <Button asChild size="lg">
      <Link to="/search">Search Practitioners</Link>
      </Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}