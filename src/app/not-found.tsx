import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-custom flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="text-8xl font-bold text-brand-200">404</div>
      <h1 className="mt-4 text-3xl font-bold text-neutral-900">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-neutral-500">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="btn-primary btn-md mt-8">
        Go Home
      </Link>
    </div>
  );
}
