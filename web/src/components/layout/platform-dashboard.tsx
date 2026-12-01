import { School, Users, CheckCircle2, Clock3 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { title: "Total Schools", value: "0", icon: School },
  { title: "Active Schools", value: "0", icon: CheckCircle2 },
  { title: "Administrators", value: "0", icon: Users },
  { title: "Pending Setup", value: "0", icon: Clock3 },
];

export function PlatformDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Dashboard Overview
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Monitor schools and platform operations.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="size-5 text-primary" />
            </CardHeader>

            <CardContent>
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Awaiting live data integration
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Schools</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="flex min-h-48 flex-col items-center justify-center gap-2 text-center">
            <School className="size-9 text-muted-foreground" />
            <p className="font-medium">No schools to display</p>
            <p className="text-sm text-muted-foreground">
              School management will be connected to the backend later.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
