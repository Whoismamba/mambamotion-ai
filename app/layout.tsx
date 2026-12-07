import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'MambaMotion AI — Music Video Studio', description: 'Create beat-synchronized social videos with MambaMotion AI.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
