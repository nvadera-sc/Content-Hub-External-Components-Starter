import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mdiInformationOutline } from "@mdi/js";

export default () => {
  return (
    <>
      <Button>Button Component</Button>
      <FieldSet>
        <FieldLegend>FieldSet Component</FieldLegend>
        <FieldDescription>FieldSet Description</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel>Field Label</FieldLabel>
            <Input placeholder="Input Component" />
            <FieldDescription>Field Description</FieldDescription>
          </Field>
        </FieldGroup>
      </FieldSet>
      <div><Icon path={mdiInformationOutline} /></div>
      <Select>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select a product" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Products</SelectLabel>
            <SelectItem value="XMCloud">XM Cloud</SelectItem>
            <SelectItem value="contentHub">Content Hub</SelectItem>
            <SelectItem value="CDP">CDP</SelectItem>
            <SelectItem value="Blok" disabled>Blok</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </>
  );
};
