import { EmptyState } from "./EmptyState";

export function AccessDenied() {
  return (
    <EmptyState
      icon="lock"
      title="You don’t have access to this section"
      text="Your roles don’t include it. Someone who manages admin users can change that."
    />
  );
}
