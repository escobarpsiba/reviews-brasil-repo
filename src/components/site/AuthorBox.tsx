export function AuthorBox({ author, role, bio }: { author: string; role: string; bio: string }) {
  const initials = author.split(" ").map((n) => n[0]).slice(0, 2).join("");
  return (
    <div className="mt-12 rounded-xl border border-border bg-muted/40 p-6 flex gap-5">
      <div className="h-14 w-14 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif text-lg">
        {initials}
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Escrito por</p>
        <p className="mt-1 font-serif text-lg text-primary">{author}</p>
        <p className="text-sm text-muted-foreground">{role}</p>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80 max-w-2xl">{bio}</p>
      </div>
    </div>
  );
}
