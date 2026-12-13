// אודות קבוצת שורשים. שייך לצוות 1 (צוות אודות). כל מה שבתיקייה team-1 שייך לצוות 1 בלבד.
// קומפוננטות של הצוות: app/team-1/_components · תמונות: public/team-1
// הכתובת באתר: /about

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold">אודות קבוצת שורשים</h1>
      <p className="mt-4 text-lg opacity-70">כאן צוות אודות בונה את עמוד האודות ואת חברי העמותה.</p>
    </main>
  );
}
