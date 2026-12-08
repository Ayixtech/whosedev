import type { Metadata } from 'next';
import { Blocks, PageHero } from '../../components/Blocks';
import CtaBand from '../../components/CtaBand';
import Newsletter from '../../components/Newsletter';
import { about, aboutHero } from '../../lib/about';

export const metadata: Metadata = { title: 'WhoseDev | About' };

export default function About() {
  return (
    <>
      <PageHero {...aboutHero}>
        <div className="cta" style={{ marginTop: 28 }}><a className="btn p" href="/pricing">Explore WhoseDev</a><a className="btn" href="/more">Explore the architecture</a></div>
      </PageHero>
      <Blocks blocks={about} />
      <CtaBand title="Build with WhoseDev" a={['Get Started', '/signin']} b={['Report a bug', 'https://github.com/anotiai/whosedev-issue-tracker/issues/new/choose']} />
      <Newsletter />
    </>
  );
}
