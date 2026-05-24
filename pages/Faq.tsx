import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Card, CardContent } from "../components/ui/card";

export default function Faq() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section>
      <Card>
      <CardContent className="p-6">
      <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="verification">
      <AccordionTrigger>How are practitioners verified?</AccordionTrigger>
      <AccordionContent>Verification includes professional credential and licensing checks.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="appointments">
      <AccordionTrigger>Can I cancel appointments?</AccordionTrigger>
      <AccordionContent>Yes, patients can reschedule or cancel from My Appointments.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="security">
      <AccordionTrigger>Is messaging secure?</AccordionTrigger>
      <AccordionContent>Yes, messaging is encrypted and role-restricted.</AccordionContent>
      </AccordionItem>
      </Accordion>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}