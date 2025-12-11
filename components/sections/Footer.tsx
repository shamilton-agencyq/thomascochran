interface FooterProps {
  copyrightText?: string;
}

export function Footer({
  copyrightText = "© 2025 Cochran Consulting, LLC",
}: FooterProps) {
  return (
    <footer className="py-8 border-t">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-sm text-muted-foreground">
          {copyrightText}
        </p>
      </div>
    </footer>
  );
}
