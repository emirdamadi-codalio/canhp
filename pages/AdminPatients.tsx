import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";

export default function AdminPatients() {
    const [query, setQuery] = useState("");
    const [statusText, setStatusText] = useState("");
    const rows = [
      { id: "u1", name: "Jordan Lee", email: "jordan@example.com", status: "Active" },
      { id: "u2", name: "Amira Khan", email: "amira@example.com", status: "Active" },
      { id: "u3", name: "Noah Wright", email: "noah@example.com", status: "Review" },
    ];
    const filtered = useMemo(() => {
      const normalized = query.trim().toLowerCase();
      if (!normalized) {
        return rows;
      }
      return rows.filter((row) => row.name.toLowerCase().includes(normalized) || row.email.toLowerCase().includes(normalized));
    }, [query]);
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Card className="shadow-sm">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <CardTitle>Patient Management</CardTitle>
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patients" className="max-w-xs" />
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Patient</TableHead>
      <TableHead>Email</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((patient) => (
      <TableRow key={patient.id}>
      <TableCell className="font-medium">{patient.name}</TableCell>
      <TableCell>{patient.email}</TableCell>
      <TableCell><Badge variant="secondary">{patient.status}</Badge></TableCell>
      <TableCell className="text-right">
      <div className="flex justify-end gap-2">
      <Button size="sm" variant="outline" onClick={() => setStatusText(`Viewing ${patient.name}.`)}>View Account</Button>
      <Button size="sm" variant="destructive" onClick={() => setStatusText(`${patient.name} deactivated.`)}>Deactivate</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      {statusText ? <p className="mt-3 text-sm text-muted-foreground">{statusText}</p> : null}
      </section>
      </div>
    </div>
  );
}