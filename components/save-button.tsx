import { saveOpportunity } from "@/app/opportunities/actions";
import { Button } from "@/components/ui/button";

export function SaveButton({
  opportunityId,
  saved,
}: {
  opportunityId: string;
  saved: boolean;
}) {
  if (saved) {
    return <span className="text-sm text-brand-300">Saved</span>;
  }
  return (
    <form action={saveOpportunity}>
      <input type="hidden" name="opportunity_id" value={opportunityId} />
      <Button type="submit" variant="secondary">
        Save
      </Button>
    </form>
  );
}
