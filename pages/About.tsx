import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

export default function About() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
  <Card className="shadow-sm">
  <CardHeader>
  <CardTitle>About Canadian Health Practitioner Marketplace</CardTitle>
  <CardDescription>We connect patients with verified health practitioners across Canada through secure, accessible digital experiences.</CardDescription>
  </CardHeader>
  <CardContent className="space-y-3 text-sm text-muted-foreground">
  <p>Our platform helps patients discover trusted providers and book appointments while giving practitioners modern tools to manage availability, communication, and profile visibility.</p>
  <p>Built around privacy, usability, and transparency, CHPM supports better care coordination for patients, practitioners, and administrators.</p>
  </CardContent>
  </Card>
  </section>
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {[
  "User-Centric",
  "Accessible",
  "Trustworthy",
  "Efficient",
  "Consistent",
  ].map((value) => (
  <Card key={value} className="shadow-sm">
  <CardHeader>
  <CardTitle className="text-lg">{value}</CardTitle>
  <CardDescription>
  Core principle that guides our product decisions and patient-practitioner experience.
  </CardDescription>
  </CardHeader>
  </Card>
  ))}
  </section>
      </div>
    </div>
  );
}