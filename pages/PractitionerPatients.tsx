import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";

export default function PractitionerPatients() {
    const [query, setQuery] = useState("");
    const [actionText, setActionText] = useState("");
    const patients = [
      { id: "p1", name: "Jordan Lee", status: "Active", lastVisit: "Apr 02" },
      { id: "p2", name: "Amira Khan", status: "Follow-up", lastVisit: "Mar 28" },
      { id: "p3", name: "Noah Wright", status: "Active", lastVisit: "Mar 25" },
    ];
    const filteredPatients = useMemo(() => {
      const normalized = query.trim().toLowerCase();
      if (!normalized) {
        return patients;
      }
      return patients.filter((patient) => patient.name.toLowerCase().includes(normalized));
    }, [query]);
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Card className="shadow-sm">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <CardTitle>My Patients</CardTitle>
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patients" className="max-w-xs" />
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Patient</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Last Visit</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filteredPatients.map((patient) => (
      <TableRow key={patient.id}>
      <TableCell className="font-medium">{patient.name}</TableCell>
      <TableCell><Badge variant="secondary">{patient.status}</Badge></TableCell>
      <TableCell>{patient.lastVisit}</TableCell>
      <TableCell className="text-right">
      <div className="flex justify-end gap-2">
      <Button size="sm" variant="outline" onClick={() => setActionText(`Opened notes for ${patient.name}.`)}>View Notes</Button>
      <Button size="sm" onClick={() => setActionText(`Messaging ${patient.name}.`)}>Message</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      {actionText ? <p className="mt-3 text-sm text-muted-foreground">{actionText}</p> : null}
      </section>
      </div>
    </div>
  );
}