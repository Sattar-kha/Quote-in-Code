import { SERVICE_PILLARS } from '../data/siteContent';
import { ServicePageTemplate } from '../components/ServicePageTemplate';

export function DevelopServicesPage() {
  const pillar = SERVICE_PILLARS.find((p) => p.key === 'develop')!;
  return <ServicePageTemplate pillar={pillar} />;
}
