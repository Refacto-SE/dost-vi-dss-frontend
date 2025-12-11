import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Card } from "@/src/components/ui/card";

export default function SampleTest() {
  return (
    <main className="p-8 space-y-6 max-w-md mx-auto">
      <Card className="p-6 space-y-4 bg-green-100">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input id="title" placeholder="Shadcn Input" />
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox id="chkbox" />
          <Label htmlFor="chkbox">Shadcn Checkbox</Label>
        </div>

        <Button type="submit">Shadcn Submit</Button>
      </Card>
    </main>
  );
}
