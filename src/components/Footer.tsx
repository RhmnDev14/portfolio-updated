export default function Footer() {
  return (
    <footer className="bg-ink text-sheet">
      <div className="wrap py-[clamp(3.5rem,8vw,6rem)]">
        <p className="font-display text-[clamp(2.25rem,7vw,4.5rem)] font-extrabold tracking-[-0.03em] leading-[0.95] max-w-4xl">
          Need a backend that stays up? Let&apos;s talk.
        </p>
        <a
          href="mailto:rahmanumardi@gmail.com"
          className="mt-8 inline-block text-[clamp(1.0625rem,2.5vw,1.5rem)] font-medium break-all sm:break-normal text-gopher underline decoration-2 underline-offset-8 hover:text-sheet"
        >
          rahmanumardi@gmail.com
        </a>
        <p className="mt-16 border-t border-sheet/15 pt-6 text-sm text-sheet/60">
          © {new Date().getFullYear()} Rahman Umardi. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
