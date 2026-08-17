"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container-custom flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="text-6xl font-bold text-error-200">!</div>
      <h1 className="mt-4 text-3xl font-bold text-neutral-900">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-neutral-500">
        An unexpected error occurred. Please try again.
      </p>
      <button onClick={reset} className="btn-primary btn-md mt-8">
        Try Again
      </button>
    </div>
  );
}
