import { useEffect, useState } from "react";
import { AdminSidebar } from "../../components/layout/AdminSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useToast } from "../../components/ui/use-toast";
import { manageJobRoles, type JobRole } from "../../api/adminApi";
import { Plus, Edit2, Trash2, BriefcaseBusiness } from "lucide-react";

export default function ManageJobRoles() {
  const [roles, setRoles] = useState<JobRole[]>([]);
  const [editingRole, setEditingRole] = useState<JobRole | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    document.body.classList.add("theme-admin");
    manageJobRoles().then(data => setRoles(data));
    return () => document.body.classList.remove("theme-admin");
  }, []);

  const openAddDialog = () => {
    setFormName("");
    setFormCategory("");
    setIsAdding(true);
  };

  const openEditDialog = (role: JobRole) => {
    setFormName(role.name);
    setFormCategory(role.category);
    setEditingRole(role);
  };

  const closeDialogs = () => {
    setIsAdding(false);
    setEditingRole(null);
  };

  const handleSaveRole = () => {
    if (!formName.trim() || !formCategory.trim()) {
      toast({ variant: "destructive", title: "Missing fields", description: "Role name and category are required." });
      return;
    }

    if (editingRole) {
      setRoles(roles.map(r => r.id === editingRole.id ? { ...r, name: formName, category: formCategory } : r));
      toast({ title: "Role Updated", description: `${formName} has been updated.` });
    } else {
      const newRole: JobRole = {
        id: `role_${Date.now()}`,
        name: formName,
        category: formCategory,
        questionsCount: 0,
      };
      setRoles([...roles, newRole]);
      toast({ title: "Role Added", description: `${formName} has been added.` });
    }
    closeDialogs();
  };

  const handleDeleteRole = (roleId: string) => {
    const role = roles.find(r => r.id === roleId);
    setRoles(roles.filter(r => r.id !== roleId));
    setPendingDeleteId(null);
    toast({ title: "Role Deleted", description: `${role?.name ?? "Role"} has been removed.` });
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <AdminSidebar />
      
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2 text-foreground">Job Roles Configuration</h1>
              <p className="text-muted-foreground">Manage roles available for mock interviews and skill gaps.</p>
            </div>
            <Button variant="adminPrimary" className="shrink-0" onClick={openAddDialog}>
              <Plus size={16} className="mr-2" /> Add New Role
            </Button>
          </div>

          <Card className="theme-admin-surface border-border">
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <BriefcaseBusiness size={18} className="text-primary" /> Active Roles
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/10">
                  <TableRow className="border-border/50 hover:bg-transparent">
                    <TableHead className="font-semibold text-primary">Role Name</TableHead>
                    <TableHead className="font-semibold text-primary">Category</TableHead>
                    <TableHead className="font-semibold text-primary text-center">Interview Bank Size</TableHead>
                    <TableHead className="font-semibold text-primary text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-border/30">
                  {roles.map((role) => (
                    <TableRow key={role.id} className="border-border/30 hover:bg-muted/5">
                      <TableCell className="font-medium text-foreground">{role.name}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-secondary/50 text-foreground border-border/50 font-normal">
                          {role.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-muted-foreground">{role.questionsCount} questions</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-primary"
                            onClick={() => openEditDialog(role)}
                          >
                            <Edit2 size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => setPendingDeleteId(role.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>

      <Dialog open={isAdding || editingRole !== null} onOpenChange={(open) => !open && closeDialogs()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingRole ? "Edit Job Role" : "Add New Job Role"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="role-name">Role Name</Label>
              <Input id="role-name" value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="e.g. Backend Developer" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role-category">Category</Label>
              <Input id="role-category" value={formCategory} onChange={(e) => setFormCategory(e.target.value)} placeholder="e.g. Engineering" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeDialogs}>Cancel</Button>
            <Button onClick={handleSaveRole}>{editingRole ? "Save Changes" : "Add Role"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={pendingDeleteId !== null} onOpenChange={(open) => !open && setPendingDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this job role?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove the role and its interview question bank. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => pendingDeleteId && handleDeleteRole(pendingDeleteId)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
