import { Hero } from "@/components/home/Hero";
import { WhatIDo } from "@/components/home/WhatIDo";
import { ProofMetrics } from "@/components/home/ProofMetrics";
import { BrandWall } from "@/components/home/BrandWall";
import { Testimonials } from "@/components/home/Testimonials";
import { VideoStrip } from "@/components/home/VideoStrip";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { Principles } from "@/components/home/Principles";
import { WaysToWork } from "@/components/home/WaysToWork";
import { ClosingCta } from "@/components/home/ClosingCta";
import { JsonLd, personSchema, websiteSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[personSchema(), websiteSchema()]} />
      <Hero>
        <VideoStrip />
      </Hero>
      <WhatIDo />
      <ProofMetrics />
      <BrandWall />
      <Testimonials />
      <AboutTeaser />
      <Principles index="05" />
      <WaysToWork index="06" />
      <ClosingCta />
    </>
  );
}
