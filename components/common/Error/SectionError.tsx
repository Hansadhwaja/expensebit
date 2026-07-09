import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SectionErrorProps {
  title: string;
  message?: string;
}

export function SectionError({
  title,
  message = "Unable to load this section.",
}: SectionErrorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex min-h-28 items-center justify-center rounded-lg border border-dashed">
          <p className="text-sm text-muted-foreground">
            {message}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}