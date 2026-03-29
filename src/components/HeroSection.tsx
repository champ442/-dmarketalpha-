import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-portrait.jpg"
          alt="Trading professional"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0" style={{ background: "var(--hero-gradient)" }} />
      </div>
      <div className="relative z-10 container mx-auto px-6 py-20 max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight uppercase">
          Turn <span className="text-primary">$10</span> into{" "}
          <span className="text-primary">$100</span> by learning how to earn
          with crypto the smart way.
        </h1>
        <p className="mt-6 text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
          No experience needed — just a simple system designed for beginners to
          start growing their money from day one.
        </p>
        <a
          href="https://t.me/dmarketalpha?text=Hi%20Fred!%20How%20can%20I%20start%20earning%3F"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-3 bg-primary text-primary-foreground font-display text-lg font-semibold uppercase tracking-wider px-10 py-4 rounded-md animate-pulse-glow transition-transform hover:scale-105"
        >
          START EARNING TODAY!
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
