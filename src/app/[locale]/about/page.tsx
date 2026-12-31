import AboutPage from './AboutPage';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <AboutPage params={params} />;
}
