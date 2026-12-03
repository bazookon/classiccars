import { SheetStage } from "@/components/sheet/SheetStage";
import { asSheet, mustangInput } from "@/lib/samples";

export function TemplatePreview() {
  return <SheetStage data={asSheet(mustangInput)} download />;
}
