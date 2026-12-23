import { SERVICE_PILLARS } from '../data/siteContent';
import { ServicePageTemplate } from '../components/ServicePageTemplate';

export function ManageGrowServicesPage() {
  const pillar = SERVICE_PILLARS.find((p) => p.key === 'manage-grow')!;
  return <ServicePageTemplate pillar={pillar} />;
}
