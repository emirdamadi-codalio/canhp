import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { ScrollArea } from "../components/ui/scroll-area";

import { useMemo, useState } from "react";

export default function PatientMessages() {
    const [search, setSearch] = useState("");
    const [selectedThreadId, setSelectedThreadId] = useState("t1");
    const [replyText, setReplyText] = useState("");
    const [composerOpen, setComposerOpen] = useState(false);
    const [statusText, setStatusText] = useState("");
    const threads = [
      { id: "t1", name: "Dr. Maya Chen", preview: "Please continue medication for 7 days.", unread: 1 },
      { id: "t2", name: "Clinic Reception", preview: "Your appointment reminder for Friday.", unread: 0 },
      { id: "t3", name: "Aisha Noor", preview: "How did your exercises feel this week?", unread: 2 },
    ];
    const filteredThreads = useMemo(() => {
      const normalized = search.trim().toLowerCase();
      if (!normalized) {
        return threads;
      }
      return threads.filter((thread) => thread.name.toLowerCase().includes(normalized));
    }, [search]);
    const activeThread = filteredThreads.find((thread) => thread.id === selectedThreadId) ?? filteredThreads[0];
    const handleSend = () => {
      if (!replyText.trim()) {
        setStatusText("Enter a message before sending.");
        return;
      }
      setStatusText("Message sent securely.");
      setReplyText("");
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr]">
      <Card className="shadow-sm">
      <CardContent className="space-y-3 p-4">
      <div className="flex gap-2">
      <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search conversations" />
      <Button variant="outline" onClick={() => setComposerOpen((prev) => !prev)}>New</Button>
      </div>
      <ScrollArea className="h-[360px]">
      <div className="space-y-2 pr-2">
      {filteredThreads.map((thread) => (
      <button key={thread.id} type="button" onClick={() => setSelectedThreadId(thread.id)} className="w-full rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted">
      <p className="font-medium">{thread.name}</p>
      <p className="text-xs text-muted-foreground">{thread.preview}</p>
      </button>
      ))}
      </div>
      </ScrollArea>
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardContent className="space-y-4 p-4">
      <div className="flex items-center justify-between">
      <p className="font-medium">{activeThread?.name ?? "No conversation selected"}</p>
      {activeThread?.unread ? <Badge>{activeThread.unread} unread</Badge> : null}
      </div>
      <div className="min-h-40 rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
      {composerOpen ? "Compose a new secure message to your practitioner." : activeThread?.preview ?? "Select a thread to read and reply."}
      </div>
      <div className="flex gap-2">
      <Input value={replyText} onChange={(event) => setReplyText(event.target.value)} placeholder="Type your message" />
      <Button onClick={handleSend}>Send</Button>
      </div>
      {statusText ? <p className="text-sm text-muted-foreground">{statusText}</p> : null}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}