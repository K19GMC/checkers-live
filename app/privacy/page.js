export const metadata = {
  title: 'Privacy Policy · Checkers Live',
  description: 'What Checkers Live does with your information.',
};

const h2 = { margin: '18px 0 6px', fontSize: '1.05rem' };
const ul = { margin: '6px 0 0', paddingLeft: '20px' };

export default function Privacy() {
  return (
    <main className="c">
      <h1>Privacy Policy</h1>
      <p style={{ margin: 0, fontWeight: 400, opacity: 0.85 }}>
        Checkers Live · Last updated 8 December 2026
      </p>

      <div className="card" style={{ textAlign: 'left', fontWeight: 400, lineHeight: 1.55 }}>
        <p style={{ margin: 0 }}>
          Checkers Live is a live checkers game you play in a browser. The Android app shows this
          same website. This page explains what the game does with your information. In short: it
          only handles what it needs to run a match, and it does not track you.
        </p>

        <h2 style={h2}>What the game handles</h2>
        <ul style={ul}>
          <li><strong>Nickname.</strong> You type a name (up to 16 characters). Other players in your game see it.</li>
          <li><strong>Avatar.</strong> If you do not take a photo, your avatar is drawn from your nickname and is not personal data. If you choose to take a photo, the game uses your camera and that photo becomes your avatar.</li>
          <li><strong>Game play.</strong> Moves, results, the round and the timing are kept so the game can run and show the bracket.</li>
          <li><strong>A game code and a pass.</strong> A 6-digit game code (PIN) and a per-tab pass, so the server knows which player you are.</li>
        </ul>

        <h2 style={h2}>Camera</h2>
        <p style={{ margin: 0 }}>
          The camera turns on only when you tap to take a photo. You can skip it and still play. The
          photo is sent to the game server and shown to the players in your match as your avatar.
        </p>

        <h2 style={h2}>What the game does not do</h2>
        <ul style={ul}>
          <li>No accounts, no email, no password.</li>
          <li>No advertising, and no third-party trackers or analytics.</li>
          <li>No tracking cookies. It uses your browser&rsquo;s session storage to remember your game while the tab is open.</li>
        </ul>

        <h2 style={h2}>Where it is kept, and for how long</h2>
        <p style={{ margin: 0 }}>
          Game rooms are stored with our hosting and database providers (Vercel and Upstash) only for
          as long as a match needs, then they expire (about 6 hours). Your per-tab pass lives only in
          your browser.
        </p>

        <h2 style={h2}>Sharing</h2>
        <p style={{ margin: 0 }}>
          Your information is not sold. It is only handled by the hosting and database providers that
          run the game, and shown to the other players in your match.
        </p>

        <h2 style={h2}>Children</h2>
        <p style={{ margin: 0 }}>
          Checkers Live is made for players of all ages, including children. There are no accounts
          and no ads. A player only enters a nickname, and may choose to add a photo for their
          avatar.
        </p>

        <h2 style={h2}>The Android app</h2>
        <p style={{ margin: 0 }}>
          The Checkers Live Android app shows this same website. It asks for internet access, and for
          camera access only when you choose to take a photo.
        </p>

        <h2 style={h2}>Changes</h2>
        <p style={{ margin: 0 }}>If this policy changes, the date at the top changes with it.</p>

        <h2 style={h2}>Questions</h2>
        <p style={{ margin: 0 }}>
          Open an issue at{' '}
          <a href="https://github.com/K19GMC/checkers-live/issues">
            github.com/K19GMC/checkers-live/issues
          </a>.
        </p>
      </div>

      <a className="home-link" href="/" style={{ textAlign: 'center' }}>Back to the game</a>
    </main>
  );
}
