import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { MODELS as LIST } from './models';
import { MotionConfig } from 'motion/react';
import { getModel } from './models';
import { useRoute } from './shared';
import { Gallery } from './Gallery';
import { LandingTemplate } from './Template';

function Pages() {
  const route = useRoute();
  const model = route ? getModel(route) : undefined;
  return (
    <MotionConfig reducedMotion="user">
      {model ? <LandingTemplate key={model.slug} model={model} /> : <Gallery />}
    </MotionConfig>
  );
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="landing" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.name, kind: m.kind })) : []} />
    </>
  );
}
