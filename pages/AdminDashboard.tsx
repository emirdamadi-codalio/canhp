import React from "react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

export default function AdminDashboard() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {[
      { label: "Total Practitioners", value: "1,245" },
      { label: "Total Patients", value: "18,730" },
      { label: "Pending Verifications", value: "27" },
      { label: "System Alerts", value: "3" },
      ].map((item) => (
      <Card key={item.label} className="shadow-sm">
      <CardHeader><CardTitle className="text-base">{item.label}</CardTitle></CardHeader>
      <CardContent><p className="text-3xl font-semibold text-primary">{item.value}</p></CardContent>
      </Card>
      ))}
      </div>
      <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
      <CardTitle>Recent Platform Activity</CardTitle>
      <Badge variant="secondary">Live</Badge>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Time</TableHead>
      <TableHead>Event</TableHead>
      <TableHead>Actor</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      <TableRow><TableCell>09:14</TableCell><TableCell>Practitioner verified</TableCell><TableCell>Admin Team</TableCell></TableRow>
      <TableRow><TableCell>10:02</TableCell><TableCell>Patient account deactivated</TableCell><TableCell>Compliance</TableCell></TableRow>
      <TableRow><TableCell>11:27</TableCell><TableCell>Security policy updated</TableCell><TableCell>System</TableCell></TableRow>
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}