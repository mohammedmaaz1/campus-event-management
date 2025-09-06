import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings as SettingsIcon, School, Bell, Shield, Database, Save } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const [settings, setSettings] = useState({
    collegeName: "University College",
    adminEmail: "admin@college.edu",
    maxEventsPerMonth: "50",
    autoApproveRegistrations: true,
    emailNotifications: true,
    smsNotifications: false,
    requireFeedback: true,
    allowCancellations: true
  });

  const { toast } = useToast();

  const handleSave = () => {
    // Here you would typically save to backend
    toast({
      title: "Settings Saved",
      description: "Your settings have been updated successfully.",
    });
  };

  return (
    <DashboardLayout title="Settings">
      <div className="max-w-2xl space-y-6">
        {/* College Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <School className="h-5 w-5" />
              College Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="collegeName">College Name</Label>
              <Input
                id="collegeName"
                value={settings.collegeName}
                onChange={(e) => setSettings(prev => ({ ...prev, collegeName: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="adminEmail">Admin Email</Label>
              <Input
                id="adminEmail"
                type="email"
                value={settings.adminEmail}
                onChange={(e) => setSettings(prev => ({ ...prev, adminEmail: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxEvents">Max Events Per Month</Label>
              <Input
                id="maxEvents"
                type="number"
                value={settings.maxEventsPerMonth}
                onChange={(e) => setSettings(prev => ({ ...prev, maxEventsPerMonth: e.target.value }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Event Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5" />
              Event Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-approve Registrations</Label>
                <div className="text-sm text-muted-foreground">
                  Automatically approve student registrations for events
                </div>
              </div>
              <Switch
                checked={settings.autoApproveRegistrations}
                onCheckedChange={(checked) => setSettings(prev => ({ ...prev, autoApproveRegistrations: checked }))}
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Require Feedback</Label>
                <div className="text-sm text-muted-foreground">
                  Require students to provide feedback after attending events
                </div>
              </div>
              <Switch
                checked={settings.requireFeedback}
                onCheckedChange={(checked) => setSettings(prev => ({ ...prev, requireFeedback: checked }))}
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Allow Cancellations</Label>
                <div className="text-sm text-muted-foreground">
                  Allow students to cancel their event registrations
                </div>
              </div>
              <Switch
                checked={settings.allowCancellations}
                onCheckedChange={(checked) => setSettings(prev => ({ ...prev, allowCancellations: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <div className="text-sm text-muted-foreground">
                  Send email notifications for event updates
                </div>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => setSettings(prev => ({ ...prev, emailNotifications: checked }))}
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>SMS Notifications</Label>
                <div className="text-sm text-muted-foreground">
                  Send SMS notifications for important updates
                </div>
              </div>
              <Switch
                checked={settings.smsNotifications}
                onCheckedChange={(checked) => setSettings(prev => ({ ...prev, smsNotifications: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Database Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Database Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium">Export Data</h4>
                <p className="text-sm text-muted-foreground">
                  Download all event and student data as CSV
                </p>
              </div>
              <Button variant="outline">Export CSV</Button>
            </div>
            
            <Separator />
            
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium">Backup Database</h4>
                <p className="text-sm text-muted-foreground">
                  Create a backup of your database
                </p>
              </div>
              <Button variant="outline">Create Backup</Button>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;