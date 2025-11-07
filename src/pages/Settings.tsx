
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Check } from "lucide-react";

export default function Settings() {
  const [saving, setSaving] = useState(false);

  const saveSettings = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Settings saved successfully");
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your cloud billing dashboard preferences
        </p>
      </div>

      <Tabs defaultValue="general">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="w-full sm:w-48">
            <TabsList className="flex flex-col h-auto w-full gap-1">
              <TabsTrigger value="general" className="justify-start w-full">General</TabsTrigger>
              {/* <TabsTrigger value="api" className="justify-start w-full">API Integration</TabsTrigger> */}
              <TabsTrigger value="notifications" className="justify-start w-full">Notifications</TabsTrigger>
              {/* <TabsTrigger value="account" className="justify-start w-full">Account</TabsTrigger> */}
            </TabsList>
          </div>
          <div className="flex-1">
            <TabsContent value="general">
              <GeneralSettings onSave={saveSettings} saving={saving} />
            </TabsContent>
            {/* <TabsContent value="api">
              <APISettings onSave={saveSettings} saving={saving} />
            </TabsContent> */}
            <TabsContent value="notifications">
              <NotificationSettings onSave={saveSettings} saving={saving} />
            </TabsContent>
            {/* <TabsContent value="account">
              <AccountSettings onSave={saveSettings} saving={saving} />
            </TabsContent> */}
          </div>
        </div>
      </Tabs>
    </div>
  );
}

interface SettingsSectionProps {
  onSave: () => void;
  saving: boolean;
}

function GeneralSettings({ onSave, saving }: SettingsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>General Settings</CardTitle>
        <CardDescription>Configure general dashboard preferences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="default-project">Default Project</Label>
          <Input id="default-project" defaultValue="24-CPR-8532" />
          <p className="text-sm text-muted-foreground">
            Set the default project code when dashboard loads
          </p>
        </div>

        <Separator />

        <div className="grid gap-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="refresh-interval">Auto-refresh Interval (minutes)</Label>
              <p className="text-sm text-muted-foreground">
                How often dashboard data should refresh automatically
              </p>
            </div>
            <Input 
              id="refresh-interval" 
              type="number" 
              defaultValue="15" 
              className="w-20 text-right"
              min="1" 
              max="60"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="auto-refresh" defaultChecked />
            <Label htmlFor="auto-refresh">Enable auto-refresh</Label>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Switch id="cost-breakdown" defaultChecked />
            <Label htmlFor="cost-breakdown">Show cost breakdown on dashboard</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="resource-stats" defaultChecked />
            <Label htmlFor="resource-stats">Show resource statistics on dashboard</Label>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button onClick={onSave} disabled={saving}>
          {saving ? (
            <>Saving...</>
          ) : (
            <>
              <Check className="mr-2 h-4 w-4" />
              Save changes
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

// function APISettings({ onSave, saving }: SettingsSectionProps) {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>API Integration Settings</CardTitle>
//         <CardDescription>Configure cloud provider API connections</CardDescription>
//       </CardHeader>
//       <CardContent className="space-y-6">
//         <div className="space-y-4">
//           <h3 className="text-lg font-medium">AWS Integration</h3>
//           <div className="grid gap-2">
//             <Label htmlFor="aws-account">AWS Account ID</Label>
//             <Input id="aws-account" placeholder="123456789012" />
//           </div>
//           <div className="grid gap-2">
//             <Label htmlFor="aws-region">Default Region</Label>
//             <Input id="aws-region" defaultValue="us-east-1" />
//           </div>
//           <div className="flex items-center space-x-2">
//             <Switch id="aws-enabled" defaultChecked />
//             <Label htmlFor="aws-enabled">Enable AWS integration</Label>
//           </div>
//         </div>

//         <Separator />

//         <div className="space-y-4">
//           <h3 className="text-lg font-medium">GCP Integration</h3>
//           <div className="grid gap-2">
//             <Label htmlFor="gcp-project">GCP Project ID</Label>
//             <Input id="gcp-project" placeholder="my-gcp-project-12345" />
//           </div>
//           <div className="grid gap-2">
//             <Label htmlFor="gcp-region">Default Region</Label>
//             <Input id="gcp-region" defaultValue="us-central1" />
//           </div>
//           <div className="flex items-center space-x-2">
//             <Switch id="gcp-enabled" defaultChecked />
//             <Label htmlFor="gcp-enabled">Enable GCP integration</Label>
//           </div>
//         </div>

//         <Separator />

//         <div className="space-y-4">
//           <h3 className="text-lg font-medium">Azure Integration</h3>
//           <div className="grid gap-2">
//             <Label htmlFor="azure-subscription">Azure Subscription ID</Label>
//             <Input id="azure-subscription" placeholder="00000000-0000-0000-0000-000000000000" />
//           </div>
//           <div className="grid gap-2">
//             <Label htmlFor="azure-region">Default Region</Label>
//             <Input id="azure-region" defaultValue="East US" />
//           </div>
//           <div className="flex items-center space-x-2">
//             <Switch id="azure-enabled" defaultChecked />
//             <Label htmlFor="azure-enabled">Enable Azure integration</Label>
//           </div>
//         </div>
//       </CardContent>
//       <CardFooter className="flex justify-end">
//         <Button onClick={onSave} disabled={saving}>
//           {saving ? (
//             <>Saving...</>
//           ) : (
//             <>
//               <Check className="mr-2 h-4 w-4" />
//               Save changes
//             </>
//           )}
//         </Button>
//       </CardFooter>
//     </Card>
//   );
// }

function NotificationSettings({ onSave, saving }: SettingsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Settings</CardTitle>
        <CardDescription>Configure how you receive alerts and notifications</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Email Notifications</h3>
          <div className="grid gap-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue="admin@fractal.ai" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch id="email-cost-alerts" defaultChecked />
              <Label htmlFor="email-cost-alerts">Cost threshold alerts</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="email-weekly-reports" defaultChecked />
              <Label htmlFor="email-weekly-reports">Weekly cost reports</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="email-resource-changes" />
              <Label htmlFor="email-resource-changes">Resource provisioning changes</Label>
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Cost Alerts</h3>
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="cost-threshold">Budget threshold (%)</Label>
                <p className="text-sm text-muted-foreground">
                  Notify when monthly costs exceed this percentage of budget
                </p>
              </div>
              <Input 
                id="cost-threshold" 
                type="number" 
                defaultValue="80" 
                className="w-20 text-right"
                min="1" 
                max="100" 
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="spike-threshold">Spike threshold (%)</Label>
                <p className="text-sm text-muted-foreground">
                  Notify when costs increase by this percentage day-over-day
                </p>
              </div>
              <Input 
                id="spike-threshold" 
                type="number" 
                defaultValue="20" 
                className="w-20 text-right"
                min="1" 
                max="100" 
              />
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button onClick={onSave} disabled={saving}>
          {saving ? (
            <>Saving...</>
          ) : (
            <>
              <Check className="mr-2 h-4 w-4" />
              Save changes
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

function AccountSettings({ onSave, saving }: SettingsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Settings</CardTitle>
        <CardDescription>Manage your account information and SSO preferences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">User Information</h3>
          <div className="grid gap-2">
            <Label htmlFor="full-name">Full Name</Label>
            <Input id="full-name" defaultValue="Amey Narvekar" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="job-title">Job Title</Label>
            <Input id="job-title" defaultValue="Cloud Engineer" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="department">Department</Label>
            <Input id="department" defaultValue="Engineering" />
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Authentication</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Azure SSO Status</p>
              <p className="text-sm text-muted-foreground">
                Using Single Sign-On with Azure Active Directory
              </p>
            </div>
            <Badge className="bg-green-500">Connected</Badge>
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch id="mfa-enabled" defaultChecked />
            <div>
              <Label htmlFor="mfa-enabled">Multi-factor Authentication</Label>
              <p className="text-sm text-muted-foreground">
                Require additional verification when signing in
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Session Preferences</h3>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
              <p className="text-sm text-muted-foreground">
                Automatically log out after inactivity
              </p>
            </div>
            <Input 
              id="session-timeout" 
              type="number" 
              defaultValue="30" 
              className="w-20 text-right"
              min="1" 
              max="240" 
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch id="remember-session" defaultChecked />
            <div>
              <Label htmlFor="remember-session">Remember Session</Label>
              <p className="text-sm text-muted-foreground">
                Stay logged in across browser sessions
              </p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" className="text-red-500 hover:text-red-600">
          Delete Account
        </Button>
        <Button onClick={onSave} disabled={saving}>
          {saving ? (
            <>Saving...</>
          ) : (
            <>
              <Check className="mr-2 h-4 w-4" />
              Save changes
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
