import { ogFor } from "@/config/og";
import { IMAGES } from "@/data/mesquiteEstates";
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...ogFor('Falcon Ridge Homes for Sale | Golf Community, Mesquite', 'Falcon Ridge homes for sale in Mesquite, Nevada. Golf-course homes with mountain and fairway views. Call Dr. Jan Duffy 702-718-2228.', "/communities/falcon-ridge", IMAGES.golfBackyard),
  title: { absolute: 'Falcon Ridge Homes for Sale | Golf Community, Mesquite' },
  description: 'Falcon Ridge homes for sale in Mesquite, Nevada. Golf-course homes with mountain and fairway views. Call Dr. Jan Duffy 702-718-2228.',
  keywords: [
    'Falcon Ridge Mesquite',
    'golf course homes Mesquite',
    'Falcon Ridge homes for sale',
    'golf community Mesquite',
  ],
};

export default function FalconRidgeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

