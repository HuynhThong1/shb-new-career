import type { Job } from "@/lib/data";
import { FlameIcon } from "./icons";

/** "Hot job" / "Mới" badge followed by the unit pill. */
export function JobTags({ job, showNew = true, unitClassName = "", compact = false }: { job: Job; showNew?: boolean; unitClassName?: string; compact?: boolean }) {
  return (
    <div className="flex gap-1.5">
      {job.hot ? (
        <span className={compact ? "mtag-hot" : "tag-hot"}>
          <FlameIcon size={compact ? 10 : 11} />
          Hot job
        </span>
      ) : (
        showNew && <span className={compact ? "mtag-new" : "tag-new"}>Mới</span>
      )}
      <span className={`tag-unit ${compact ? "!px-2 !text-[11px]" : ""} ${unitClassName}`}>{job.unit}</span>
    </div>
  );
}
