import { AppLayout } from "../components/layout/AppLayout";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <AppLayout>
      <div
        className="flex min-h-[60vh] items-center justify-center"
        data-ocid="placeholder.page"
      >
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <span className="text-2xl">🚧</span>
          </div>
          <h1 className="font-display text-xl font-bold text-foreground">
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This module is being built. Check back soon.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
