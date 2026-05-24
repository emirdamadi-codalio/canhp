import React from "react";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";

import { useState } from "react";

export default function PractitionerSchedule() {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [blocks, setBlocks] = useState(["09:00 - 09:30", "11:00 - 11:30", "15:00 - 15:30"]);
    const [draftBlock, setDraftBlock] = useState("");
    const addBlock = () => {
      if (!draftBlock.trim()) {
        return;
      }
      setBlocks((prev) => [...prev, draftBlock.trim()]);
      setDraftBlock("");
    };
    const removeBlock = (target: string) => {
      setBlocks((prev) => prev.filter((block) => block !== target));
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Availability & Time Blocks</CardTitle></CardHeader>
      <CardContent>
      <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-md border" />
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
      <CardTitle>Time Blocks</CardTitle>
      <Dialog>
      <DialogTrigger asChild>
      <Button size="sm">Add Block</Button>
      </DialogTrigger>
      <DialogContent>
      <DialogHeader><DialogTitle>Add Time Block</DialogTitle></DialogHeader>
      <div className="space-y-3">
      <Input value={draftBlock} onChange={(event) => setDraftBlock(event.target.value)} placeholder="e.g., 13:30 - 14:00" />
      <Button onClick={addBlock}>Save Block</Button>
      </div>
      </DialogContent>
      </Dialog>
      </CardHeader>
      <CardContent className="space-y-2">
      {blocks.map((block) => (
      <div key={block} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
      <span>{block}</span>
      <Button size="sm" variant="ghost" onClick={() => removeBlock(block)}>Remove</Button>
      </div>
      ))}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}