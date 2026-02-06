import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus } from "lucide-react";

interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  newUser: { name: string; email: string; role: "admin" | "evaluator" };
  setNewUser: (user: {
    name: string;
    email: string;
    role: "admin" | "evaluator";
  }) => void;
  onAddUser: () => void;
}

export function AddUserDialog({
  open,
  onOpenChange,
  newUser,
  setNewUser,
  onAddUser,
}: AddUserDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-[#0033A0] hover:bg-[#0033A0]/90">
          <UserPlus className="w-4 h-4 mr-2" /> Add New User
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Create a new user account for the evaluation system
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              placeholder="Enter full name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@dost.gov.ph"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">User Role *</Label>
            <select
              id="role"
              value={newUser.role}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  role: e.target.value as "admin" | "evaluator",
                })
              }
              className="w-full h-10 px-3 py-2 text-sm border border-input bg-background rounded-md"
            >
              <option value="evaluator">Evaluator</option>
              <option value="admin">Administrator</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={onAddUser}
            className="flex-1 bg-[#0033A0] hover:bg-[#0033A0]/90"
          >
            <UserPlus className="w-4 h-4 mr-2" /> Add User
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            variant="outline"
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
