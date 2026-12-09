import {
  EstimatorRoute,
  estimatorMetadata,
} from "@/components/pricing/estimator-page";

type Props = { params: Promise<{ lng: string }> };

// The cost calculator's French URL; see components/pricing/estimator-page.tsx.
export function generateMetadata(props: Props) {
  return estimatorMetadata(props, "fr");
}

export default function Page(props: Props) {
  return <EstimatorRoute {...props} routeLanguage="fr" />;
}
