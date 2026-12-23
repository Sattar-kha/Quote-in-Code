import { SERVICE_PILLARS } from '../data/siteContent';
import { ServicePageTemplate } from '../components/ServicePageTemplate';

export function DesignServicesPage() {
  const pillar = SERVICE_PILLARS.find((p) => p.key === 'design')!;
  return <ServicePageTemplate pillar={pillar} />;
}
