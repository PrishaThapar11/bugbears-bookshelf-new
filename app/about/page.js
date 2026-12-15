import PawEmblem from '../../components/PawEmblem';
import AboutBook from '../../components/AboutBook';
import { getReading } from '../../lib/reading';

export const revalidate = 60;

export const metadata = {
  title: 'About Me',
  description:
    "Hey, this is Bugbear. Why the name, who's behind Bugbear's Bookshelf, and what this little corner of the internet is for.",
};

// One line from the song, in your own copy of the lyrics. Leave empty to hide the quote.
const QUOTE = ``;

function Entries({ books, empty }) {
  if (books.length === 0) return <p className="shelf-empty">{empty}</p>;
  return (
    <ul className="entries">
      {books.map((b) => (
        <li key={b.id}>
          <span className="entry__title">{b.title}</span>
          {b.author && <span className="entry__author">by {b.author}</span>}
          {b.note && <p className="entry__note">{b.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export default async function About() {
  const reading = await getReading();
  const now = reading.filter((b) => b.status === 'reading').slice(0, 2);
  const next = reading.filter((b) => b.status === 'next').slice(0, 3);
  const done = reading.filter((b) => b.status === 'finished').slice(0, 3);

  const titlePage = (
    <div className="titlepage">
      <PawEmblem className="titlepage__emblem" />
      <p className="titlepage__ex">Ex Libris</p>
      <p className="titlepage__title">Bugbear&apos;s Bookshelf</p>
      <div className="rule"><span>✦</span></div>
      <p className="titlepage__by">by</p>
      <p className="titlepage__author">Prisha Thapar</p>
      <p className="titlepage__year">Est. 2025</p>
    </div>
  );

  const story = (
    <div className="obtext obtext--first">
      <h1>About Me 🐻</h1>

      <p>
        Heyy, this is Prisha. Welcome to my cozy little corner of the
        internet—Bugbear&apos;s Bookshelf. Come in, sit down, 
        and ignore the coffee stain. Both of us have had a long day.
      </p>

      <p>
        The name “Bugbear” comes from a Chloe Moriondo song. The singer 
        talks about how she constantly feels &quot;braindead&quot; next to 
        other people. Cute.
      </p>

      {QUOTE && <blockquote>{QUOTE}</blockquote>}

      <p>
        The song&apos;s chill, almost mocking tone makes light of things that are
        actually kind of serious, feeling out of place, a little lost, a little
        slower to pick up on things that seem effortless to others. And yes, that
        hit a little too close to home.
      </p>

      <p className="obcontinued">continued overleaf ›</p>
    </div>
  );

  const storyMore = (
    <div className="obtext">
      <p className="runhead">About Me · continued</p>

      <p>
        I get lost in buildings I&apos;ve been in many times. Picking what
        to eat can take me twenty minutes. I&apos;m also the person who did
        well in school, which has never once helped me find an exit.
      </p>

      <p>
        I used to think those two things should cancel each other out. Now I think
        I&apos;m just slow in the moment and thorough afterwards. I&apos;m usually the quiet
        one in the room, which means I notice a lot, and mostly that&apos;s what the writing is for.
      </p>

      <p>
        Make yourself at home. Please don&apos;t ask me for directions.
      </p>

      <p className="obsign">
        hugs and kisses,
        <br />
        Bugbear&hearts;
      </p>
    </div>
  );

  const readingPage = (
    <>
      <section className="obsection">
        <h2 className="obpage__heading">Currently Reading</h2>
        <p className="obpage__sub">on the nightstand</p>
        <Entries books={now} empty="Between books at the moment. The shelf is waiting." />
      </section>

      <section className="obsection">
        <h3>Up Next</h3>
        <Entries books={next} empty="Nothing queued yet." />
      </section>

      <section className="obsection">
        <h3>Recently Finished</h3>
        <Entries books={done} empty="Nothing finished lately." />
      </section>
    </>
  );

  return (
    <div className="has-bg" style={{ '--bg': "url('/images/about.jpg')" }}>
      <AboutBook
        titlePage={titlePage}
        story={story}
        storyMore={storyMore}
        reading={readingPage}
      />
    </div>
  );
}