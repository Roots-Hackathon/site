"use client";
// עמוד השגיאה של כל האתר. התוכן שלו שייך לצוות 4 ונמצא ב-app/team-4/_components/ErrorView.tsx.
import ErrorView from "./team-4/_components/ErrorView";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorView error={error} retry={retry} />;
}
