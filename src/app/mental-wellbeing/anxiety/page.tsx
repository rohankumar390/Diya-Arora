import { WELLBEING_HUBS } from '@/config/hubs';
import { WellbeingHubView } from '@/components/sections/WellbeingHubView';
import { buildWellbeingHubMetadata } from '@/lib/service-metadata';

export const metadata = buildWellbeingHubMetadata('anxiety');

export default function AnxietyHubPage() {
  return <WellbeingHubView hub={WELLBEING_HUBS.anxiety} />;
}
