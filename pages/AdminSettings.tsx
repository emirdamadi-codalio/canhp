import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";

export default function AdminSettings() {
    const [activeTab, setActiveTab] = useState("security");
    const [securityMfa, setSecurityMfa] = useState(true);
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [weeklyReport, setWeeklyReport] = useState(false);
    const [sessionTimeout, setSessionTimeout] = useState("30");
    const [maintenanceWindow, setMaintenanceWindow] = useState("Sundays 02:00-03:00 ET");
    const [supportEmail, setSupportEmail] = useState("support@chpm.ca");
    const [statusText, setStatusText] = useState("");
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
      <TabsList>
      <TabsTrigger value="security">Security</TabsTrigger>
      <TabsTrigger value="notifications">Notifications</TabsTrigger>
      <TabsTrigger value="platform">Platform</TabsTrigger>
      </TabsList>
      <TabsContent value="security">
      <Card className="shadow-sm"><CardContent className="space-y-4 p-6">
      <label className="flex items-center justify-between"><span className="text-sm">Require MFA for admins</span><Switch checked={securityMfa} onCheckedChange={setSecurityMfa} /></label>
      <Input value={sessionTimeout} onChange={(event) => setSessionTimeout(event.target.value)} placeholder="Session timeout (minutes)" />
      </CardContent></Card>
      </TabsContent>
      <TabsContent value="notifications">
      <Card className="shadow-sm"><CardContent className="space-y-4 p-6">
      <label className="flex items-center justify-between"><span className="text-sm">Email incident alerts</span><Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} /></label>
      <label className="flex items-center justify-between"><span className="text-sm">Weekly compliance report</span><Switch checked={weeklyReport} onCheckedChange={setWeeklyReport} /></label>
      </CardContent></Card>
      </TabsContent>
      <TabsContent value="platform">
      <Card className="shadow-sm"><CardContent className="space-y-4 p-6">
      <Input value={maintenanceWindow} onChange={(event) => setMaintenanceWindow(event.target.value)} placeholder="Maintenance window" />
      <Input value={supportEmail} onChange={(event) => setSupportEmail(event.target.value)} placeholder="Support email" />
      </CardContent></Card>
      </TabsContent>
      </Tabs>
      <div className="mt-4 flex items-center gap-3">
      <Button onClick={() => setStatusText("System settings saved.")}>Save Settings</Button>
      {statusText ? <p className="text-sm text-muted-foreground">{statusText}</p> : null}
      </div>
      </section>
      </div>
    </div>
  );
}