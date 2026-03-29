import Image from "next/image";

const reviews = [
  { name: "Alexei R.", text: "Started with just $10 and turned it into $450 in my first two weeks. The system is incredibly easy to follow — even for a complete beginner like me.", profit: "+$450" },
  { name: "Aina M.", text: "I was skeptical at first, but after my first profitable trade I was hooked. Now sitting at $380 from a $50 start. My husband wants to join too!", profit: "+$330" },
  { name: "Amir K.", text: "3 winning trades in a row on my first day. This system is legit. Best decision I've made — wish I found this sooner.", profit: "+$220" },
  { name: "Ananya S.", text: "Made my first $100 ever from trading today. Never thought this was possible for someone with zero experience. Thank you!", profit: "+$100" },
  { name: "David L.", text: "The step-by-step approach makes it so simple. I've been consistently profitable for 3 months now. Life changing.", profit: "+$1,200" },
  { name: "Sarah T.", text: "Finally a system that actually works. No fluff, no complicated charts — just clear guidance and real profits.", profit: "+$680" },
];

const StarRating = () => (
  <div className="flex gap-0.5 text-primary">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center uppercase tracking-tight mb-12">
          Look What My Students Are Saying:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((review, i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-6 flex flex-col gap-4 hover:border-primary/40 transition-colors">
              <div className="flex items-center justify-between">
                <StarRating />
                <span className="font-display text-sm font-semibold text-primary">{review.profit}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">\"{review.text}\"</p>
              <p className="font-display text-sm font-semibold text-foreground mt-auto">— {review.name}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-8">
          <Image src="/images/fred-rogers.jpg" alt="Fred Rogers - Crypto Trader" width={192} height={192} className="rounded-full object-cover object-top border-2 border-primary/40" />
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground uppercase tracking-tight mb-3">Fred Rogers</h3>
            <p className="text-muted-foreground leading-relaxed">
              Professional crypto trader with over 8 years of experience in the markets. Fred has helped thousands of beginners turn small investments into consistent profits through his proven, easy-to-follow trading strategies. His mission is simple: make crypto trading accessible to everyone, regardless of background or experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
