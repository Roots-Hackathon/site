// עמוד 404 (עמוד לא נמצא). שייך לצוות 4 (צוות גלריה ותקשורת).
// app/not-found.tsx רק מציג את הקומפוננטה הזו. עורכים כאן, לא שם.
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold">העמוד לא נמצא</h1>
      <p className="mt-4 text-lg opacity-70">כאן צוות גלריה ותקשורת בונה את עמוד 404.</p>
      <Link href="/" className="mt-6 inline-block underline">
        חזרה לדף הבית
      </Link>
    </main>
  );
}
