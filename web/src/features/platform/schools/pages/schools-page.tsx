import { useMemo, useState, type FormEvent } from "react";
import { Building2, Plus, Search, Eye } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type SchoolStatus = "active" | "setup" | "suspended";

type School = {
  id: string;
  name: string;
  slug: string;
  email: string;
  adminEmail: string;
  status: SchoolStatus;
};

const initialSchools: School[] = [
  {
    id: "1",
    name: "Sunrise Secondary School",
    slug: "sunrise",
    email: "info@sunrise.edu.np",
    adminEmail: "admin@sunrise.edu.np",
    status: "active",
  },
  {
    id: "2",
    name: "Greenfield Academy",
    slug: "greenfield",
    email: "info@greenfield.edu.np",
    adminEmail: "admin@greenfield.edu.np",
    status: "setup",
  },
  {
    id: "3",
    name: "Horizon English School",
    slug: "horizon",
    email: "info@horizon.edu.np",
    adminEmail: "admin@horizon.edu.np",
    status: "suspended",
  },
];

const statusStyles: Record<SchoolStatus, string> = {
  active: "bg-green-50 text-green-700 border-green-200",
  setup: "bg-orange-50 text-orange-700 border-orange-200",
  suspended: "bg-red-50 text-red-700 border-red-200",
};

function SchoolStatusBadge({ status }: { status: SchoolStatus }) {
  return (
    <Badge variant="outline" className={statusStyles[status]}>
      {status === "setup"
        ? "In Setup"
        : status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

export function SchoolsPage() {
  const [schools, setSchools] = useState(initialSchools);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [formError, setFormError] = useState("");

  const filteredSchools = useMemo(() => {
    return schools.filter((school) => {
      const matchesSearch = [
        school.name,
        school.slug,
        school.email,
        school.adminEmail,
      ].some((value) => value.toLowerCase().includes(search.toLowerCase()));

      const matchesStatus =
        statusFilter === "all" || school.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [schools, search, statusFilter]);

  const stats = [
    { label: "Total Schools", value: schools.length },
    {
      label: "Active Schools",
      value: schools.filter((s) => s.status === "active").length,
    },
    {
      label: "In Setup",
      value: schools.filter((s) => s.status === "setup").length,
    },
    {
      label: "Suspended",
      value: schools.filter((s) => s.status === "suspended").length,
    },
  ];

  function createSchool(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") ?? "").trim();
    const slug = String(form.get("slug") ?? "")
      .trim()
      .toLowerCase();
    const email = String(form.get("email") ?? "")
      .trim()
      .toLowerCase();
    const adminEmail = String(form.get("adminEmail") ?? "")
      .trim()
      .toLowerCase();

    const reserved = ["admin", "api", "www", "app"];

    if (!name || !slug || !email || !adminEmail) {
      setFormError("All fields are required.");
      return;
    }

    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(slug)) {
      setFormError("Enter a valid subdomain.");
      return;
    }

    if (reserved.includes(slug)) {
      setFormError("This subdomain is reserved.");
      return;
    }

    if (schools.some((school) => school.slug === slug)) {
      setFormError("This subdomain is already taken.");
      return;
    }

    const newSchool: School = {
      id: crypto.randomUUID(),
      name,
      slug,
      email,
      adminEmail,
      status: "setup",
    };

    setSchools((current) => [newSchool, ...current]);
    setCreateOpen(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Schools Management
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage school tenants and their setup.
          </p>
        </div>

        <Button
          onClick={() => {
            setFormError("");
            setCreateOpen(true);
          }}
        >
          <Plus className="size-4" />
          Add School
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Demo data only. Changes are not saved to the server.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-5">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registered Schools</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search schools..."
                className="pl-9"
              />
            </div>

            <select
              aria-label="Filter schools by status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-9 rounded-md border border-input bg-background px-3 text-sm sm:w-44"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="setup">In Setup</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <div className="hidden overflow-x-auto md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>School</TableHead>
                  <TableHead>Subdomain</TableHead>
                  <TableHead>Administrator</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredSchools.map((school) => (
                  <TableRow key={school.id}>
                    <TableCell className="font-medium">{school.name}</TableCell>

                    <TableCell className="text-muted-foreground">
                      {school.slug}
                    </TableCell>

                    <TableCell>{school.adminEmail}</TableCell>

                    <TableCell>
                      <SchoolStatusBadge status={school.status} />
                    </TableCell>

                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedSchool(school)}
                      >
                        <Eye className="size-4" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="space-y-3 md:hidden">
            {filteredSchools.map((school) => (
              <div key={school.id} className="rounded-lg border p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-primary/10 p-2 text-primary">
                    <Building2 className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{school.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {school.slug}
                    </p>
                  </div>

                  <SchoolStatusBadge status={school.status} />
                </div>

                <p className="mt-3 break-all text-sm text-muted-foreground">
                  {school.adminEmail}
                </p>

                <Button
                  variant="outline"
                  className="mt-3 w-full"
                  onClick={() => setSelectedSchool(school)}
                >
                  View Details
                </Button>
              </div>
            ))}
          </div>

          {filteredSchools.length === 0 && (
            <div className="py-10 text-center text-sm text-muted-foreground">
              No schools match your search.
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create School</DialogTitle>
            <DialogDescription>
              Add a new school tenant. This is a UI-only demo.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={createSchool} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="school-name">School Name</Label>
              <Input
                id="school-name"
                name="name"
                placeholder="Sunrise Secondary School"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="school-slug">Subdomain</Label>
              <Input
                id="school-slug"
                name="slug"
                placeholder="sunrise"
                required
              />
              <p className="text-xs text-muted-foreground">
                Example: sunrise.your-domain.com
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="school-email">School Email</Label>
              <Input id="school-email" name="email" type="email" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-email">Initial Administrator Email</Label>
              <Input id="admin-email" name="adminEmail" type="email" required />
            </div>

            {formError && (
              <p role="alert" className="text-sm text-destructive">
                {formError}
              </p>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Create Demo School</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={selectedSchool !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedSchool(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>School Details</DialogTitle>
            <DialogDescription>School tenant information</DialogDescription>
          </DialogHeader>

          {selectedSchool && (
            <div className="space-y-3 text-sm">
              <p>
                <strong>Name:</strong> {selectedSchool.name}
              </p>
              <p>
                <strong>Subdomain:</strong> {selectedSchool.slug}
              </p>
              <p>
                <strong>Email:</strong> {selectedSchool.email}
              </p>
              <p className="break-all">
                <strong>Administrator:</strong> {selectedSchool.adminEmail}
              </p>
              <SchoolStatusBadge status={selectedSchool.status} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
