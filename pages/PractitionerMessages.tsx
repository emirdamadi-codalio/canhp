import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { ScrollArea } from "../components/ui/scroll-area";

import { useMemo, useState } from "react";

export default function PractitionerMessages() {
    const [query, setQuery] = useState("");
    const [activeId, setActiveId] = useState("m1");
    const [reply, setReply] = useState("");
    const [status, setStatus] = useState("");
    const threads = [
      { id: "m1", patient: "Jordan Lee", preview: "Can we move the Friday appointment?", unread: 1 },
      { id: "m2", patient: "Amira Khan", preview: "Symptoms have improved after treatment.", unread: 0 },
      { id: "m3", patient: "Noah Wright", preview: "Need clarification on prescription dosage.", unread: 2 },
    ];
    const threadsFiltered = useMemo(() => {
      const normalized = query.trim().toLowerCase();
      if (!normalized) {
        return threads;
      }
      return threads.filter((thread) => thread.patient.toLowerCase().includes(normalized));
    }, [query]);
    const activeThread = threadsFiltered.find((thread) => thread.id === activeId) ?? threadsFiltered[0];
    const sendReply = () => {
      if (!reply.trim()) {
        setStatus("Type a message before sending.");
        return;
      }
      setStatus("Reply sent securely.");
      setReply("");
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr]">
      <Card className="shadow-sm">
      <CardContent className="space-y-3 p-4">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patient messages" />
      <ScrollArea className="h-[360px]">
      <div className="space-y-2 pr-2">
      {threadsFiltered.map((thread) => (
      <button key={thread.id} type="button" onClick={() => setActiveId(thread.id)} className="w-full rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted">
      <div className="flex items-center justify-between">
      <p className="font-medium">{thread.patient}</p>
      {thread.unread ? <Badge>{thread.unread}</Badge> : null}
      </div>
      <p className="text-xs text-muted-foreground">{thread.preview}</p>
      </button>
      ))}
      </div>
      </ScrollArea>
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardContent className="space-y-4 p-4">
      <p className="font-medium">{activeThread?.patient ?? "No thread selected"}</p>
      <div className="min-h-44 rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
      {activeThread?.preview ?? "Select a conversation to view details."}
      </div>
      <div className="flex gap-2">
      <Input value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Reply to patient" />
      <Button onClick={sendReply}>Send</Button>
      </div>
      {status ? <p className="text-sm text-muted-foreground">{status}</p> : null}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}