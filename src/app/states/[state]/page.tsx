import type { Metadata } from 'next';
import { getAllStatesWithSprings } from '@/data/springs';
import { getStateName } from '@/data/states';
import StatePageContent from '@/components/StatePageContent';

export function generateStaticParams() {
  return getAllStatesWithSprings().map((state) => ({ state }));
}

type Props = { params: Promise<{ state: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const name = getStateName(state);
  return {
    title: `Hot Springs in ${name} | Complete Directory`,
    description: `Discover all hot springs and thermal baths in ${name}. Temperatures, directions, reviews, and more on SoakPlanet.`,
  };
}

export default async function StatePage({ params }: Props) {
  const { state } = await params;
  const stateAbbr = state.toUpperCase();
  const stateName = getStateName(stateAbbr);
  return <StatePageContent stateAbbr={stateAbbr} stateName={stateName} />;
}
