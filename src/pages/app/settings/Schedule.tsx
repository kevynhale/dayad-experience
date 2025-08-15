import { Info, Pencil, ExternalLink } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { InfoBanner } from "@/components/InfoBanner";

const ScheduleSettings = () => (
  <div className="p-8 max-w-3xl">
    <h1 className="text-3xl font-bold mb-2">Schedule</h1>
    <p className="text-lg text-gray-600 mb-6">
      Choose when you'd like to receive calls and notifications. To allow your schedule to change your availability, your profile status must be set to auto-update.
    </p>

    <InfoBanner onClose={() => {}}>
      Your do not disturb hours apply to all your accounts. To avoid schedule conflicts, we recommend maintaining 1 work schedule for all accounts.
    </InfoBanner>

    <RadioGroup defaultValue="work-schedule" className="my-6">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="no-hours" id="no-hours" />
        <Label htmlFor="no-hours">No hours set</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="work-schedule" id="work-schedule" />
        <Label htmlFor="work-schedule">Work schedule</Label>
      </div>
    </RadioGroup>

    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-2">Work hours</h3>
      <p className="text-base text-gray-600 mb-4">Set your regular availability for the week.</p>
      <div className="border border-gray-200 rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
              <div key={day} className="flex items-center">
                <span className="w-28 text-gray-700">{day}</span>
                <span className="font-medium">9:00 AM - 5:00 PM</span>
              </div>
            ))}
          </div>
          <Button variant="ghost" size="icon">
            <Pencil className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center space-x-2 mt-4">
          <Checkbox id="dnd" defaultChecked />
          <Label htmlFor="dnd" className="text-sm font-medium text-gray-700">
            Do not disturb after hours
            <p className="text-xs text-gray-500 font-normal">Automatically turn off notifications outside this schedule.</p>
          </Label>
        </div>
      </div>
    </div>

    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-2">Custom hours</h3>
      <div className="flex justify-between items-center">
        <p className="text-base text-gray-600">Add holidays, quiet hours, and other exceptions to your schedule availability.</p>
        <Button variant="outline">+ Add custom hours</Button>
      </div>
    </div>

    <div>
      <h3 className="text-xl font-semibold mb-2">Time zone</h3>
      <div className="flex justify-between items-center">
        <p className="text-base text-gray-600">Profile time zone: America/Denver</p>
        <Button variant="outline">Change my time zone <ExternalLink className="w-4 h-4 ml-2" /></Button>
      </div>
    </div>
  </div>
);
export default ScheduleSettings;