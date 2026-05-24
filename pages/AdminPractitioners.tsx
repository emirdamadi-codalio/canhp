import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";

export default function AdminPractitioners() {
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [feedback, setFeedback] = useState("");
    const practitioners = [
      { id: "pr1", name: "Dr. Maya Chen", specialty: "Family Medicine", status: "verified" },
      { id: "pr2", name: "Dr. Luc Tremblay", specialty: "Mental Health", status: "pending" },
      { id: "pr3", name: "Aisha Noor", specialty: "Physiotherapy", status: "suspended" },
    ];
    const filtered = useMemo(() => {
      return practitioners.filter((item) => {
        const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = statusFilter === "all" ? true : item.status === statusFilter;
        return matchesQuery && matchesStatus;
      });
    }, [query, statusFilter]);
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Card className="shadow-sm">
      <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <CardTitle>Practitioner Management</CardTitle>
      <div className="flex flex-col gap-2 sm:flex-row">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search practitioners" className="sm:w-64" />
      <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="sm:w-48"><SelectValue placeholder="Status" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="all">All statuses</SelectItem>
      <SelectItem value="pending">Pending</SelectItem>
      <SelectItem value="verified">Verified</SelectItem>
      <SelectItem value="suspended">Suspended</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Specialty</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((row) => (
      <TableRow key={row.id}>
      <TableCell className="font-medium">{row.name}</TableCell>
      <TableCell>{row.specialty}</TableCell>
      <TableCell><Badge variant="secondary">{row.status}</Badge></TableCell>
      <TableCell className="text-right">
      <div className="flex justify-end gap-2">
      <Button size="sm" onClick={() => setFeedback(`Verified ${row.name}.`)}>Verify</Button>
      <Button size="sm" variant="destructive" onClick={() => setFeedback(`Suspended ${row.name}.`)}>Suspend</Button>
      <Dialog>
      <DialogTrigger asChild>
      <Button size="sm" variant="outline">View Profile</Button>
      </DialogTrigger>
      <DialogContent>
      <DialogHeader><DialogTitle>{row.name}</DialogTitle></DialogHeader>
      <p className="text-sm text-muted-foreground">{row.specialty} • Status: {row.status}</p>
      </DialogContent>
      </Dialog>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      {feedback ? <p className="mt-3 text-sm text-muted-foreground">{feedback}</p> : null}
      </section>
      );
          )
      </div>
    </div>
  );
}