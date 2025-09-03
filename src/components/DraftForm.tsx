import Label from "./ui/Label.tsx";
import TextInput from "./ui/Input.tsx";
import SelectType from "./ui/SelectType.tsx";
import TextArea from "./ui/TextArea.tsx";
import Button from "./ui/Button.tsx";

export default function DraftForm() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <h2 className="text-xl font-semibold">Draft form</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="providerId">Provider ID *</Label>
                        <TextInput />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="serviceOrder">Service Order *</Label>
                        <TextInput />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="carId">Car ID *</Label>
                        <TextInput />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="odometer">Odometer (mi)</Label>
                        <TextInput />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="engineHours">Engine Hours</Label>
                        <TextInput />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="type">Type *</Label>
                        <SelectType value="planned" onValueChange={() => {}} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="startDate">Start Date *</Label>
                        <TextInput />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="endDate">End Date *</Label>
                        <TextInput />
                        <p className="text-xs">End date auto-keeps +1 day after start date.</p>
                    </div>
                    <div className="md:col-span-2 flex flex-col gap-2">
                        <Label htmlFor="serviceDescription">Service Description *</Label>
                        <TextArea />
                    </div>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Button>Create Draft</Button>
                    <Button variant="danger">Delete Draft</Button>
                    <Button variant="outline">Clear All Drafts</Button>
                    <Button>Create Service Log</Button>
                </div>
            </div>
        </div>
    );
}