import type { CSSProperties } from "react";
import type { ScreenIdea } from "./data";

type Props = {
  idea: ScreenIdea;
  large?: boolean;
};

function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <span>9:41</span>
      <span className="status-icons">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

function ScreenContent({ idea }: Props) {
  switch (idea.kind) {
    case "finance":
      return (
        <>
          <div className="screen-topline"><span>Good morning</span><b>●</b></div>
          <p className="screen-eyebrow">TOTAL SAVINGS</p>
          <div className="screen-balance">$8,420<span>.50</span></div>
          <div className="screen-delta">↗ &nbsp; 12.8% this month</div>
          <div className="chart-graph"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="screen-label-row"><b>Your pockets</b><span>See all</span></div>
          <div className="pocket-row"><i>✳</i><span>Weekend away<small>Almost there</small></span><b>$640</b></div>
        </>
      );
    case "journal":
      return (
        <>
          <div className="screen-topline"><span>MONDAY, MAY 12</span><b>•••</b></div>
          <div className="journal-sun" />
          <p className="journal-kicker">A MOMENT TO KEEP</p>
          <h3 className="journal-heading">The light<br />was lovely<br />this morning.</h3>
          <p className="journal-copy">What felt like you, today?</p>
          <div className="journal-lines"><i /><i /><i /></div>
        </>
      );
    case "music":
      return (
        <>
          <div className="screen-topline centered"><span>NOW PLAYING</span><b>⌄</b></div>
          <div className="album-art">
            <div className="album-shape shape-one" />
            <div className="album-shape shape-two" />
            <div className="album-shape shape-three" />
            <span>SOFT<br />HOURS</span>
          </div>
          <div className="track-info"><b>Blue in Bloom</b><span>Small Weather</span></div>
          <div className="track-progress"><i /></div>
          <div className="track-times"><span>1:24</span><span>3:48</span></div>
          <div className="player-controls"><span>↶</span><b>Ⅱ</b><span>↷</span></div>
        </>
      );
    case "travel":
      return (
        <>
          <div className="screen-topline"><span>YOUR LITTLE GUIDE</span><b>♡</b></div>
          <div className="map-illustration">
            <div className="map-block block-one" /><div className="map-block block-two" />
            <div className="map-block block-three" /><div className="map-block block-four" />
            <div className="map-route" /><div className="map-pin">✦</div>
            <span className="map-label">RIVER WALK</span>
          </div>
          <p className="travel-kicker">SATURDAY · 3 STOPS</p>
          <h3 className="travel-title">A day in<br />Copenhagen</h3>
          <div className="travel-stop"><i>01</i><span>Little Coffee Shop<small>9 min walk</small></span><b>↗</b></div>
          <div className="travel-stop"><i>02</i><span>Design Museum<small>15 min walk</small></span><b>↗</b></div>
        </>
      );
    case "wellness":
      return (
        <>
          <div className="screen-topline"><span>TAKE A MOMENT</span><b>•••</b></div>
          <div className="breathing-orb"><i /><b>inhale</b></div>
          <h3 className="wellness-title">Come back<br />to yourself.</h3>
          <p className="wellness-copy">A 2-minute breathing break</p>
          <div className="wellness-steps"><i /><i /><i /><i /><i /></div>
          <div className="wellness-count">01:24 <span>remaining</span></div>
        </>
      );
    case "fitness":
      return (
        <>
          <div className="screen-topline"><span>YOUR WEEK</span><b>•••</b></div>
          <h3 className="fitness-title">Showing up<br />is the win.</h3>
          <div className="activity-ring"><div><b>4</b><span>days moving</span></div></div>
          <div className="week-days">{["M", "T", "W", "T", "F", "S", "S"].map((day, i) => <span className={i < 4 ? "active" : ""} key={`${day}-${i}`}>{day}<i /></span>)}</div>
          <div className="fitness-note"><b>Lovely work!</b><span>You made time for you.</span></div>
        </>
      );
    case "food":
      return (
        <>
          <div className="screen-topline"><span>TONIGHT'S DINNER</span><b>♡</b></div>
          <div className="food-art"><div className="food-plate"><i /><b>✿</b><span>GOOD<br />THINGS</span></div><i className="food-leaf">✳</i></div>
          <div className="food-meta"><span>FRESH & EASY</span><span>25 MIN</span></div>
          <h3 className="food-title">Lemony greens<br />& crispy beans</h3>
          <div className="food-tags"><span>One pan</span><span>Plant-based</span></div>
          <div className="food-button">Let's make it <b>→</b></div>
        </>
      );
    case "shopping":
      return (
        <>
          <div className="screen-topline"><span>OBJECTS FOR LIVING</span><b>⌕</b></div>
          <div className="object-art"><div className="object-vase vase-one" /><div className="object-vase vase-two" /><div className="object-shadow" /></div>
          <div className="object-category">STUDIO CERAMICS</div>
          <h3 className="object-title">The Sunday<br />vase, in clay</h3>
          <div className="object-bottom"><span>$48</span><b>ADD TO BAG &nbsp; +</b></div>
        </>
      );
    case "productivity":
      return (
        <>
          <div className="screen-topline"><span>MONDAY, MAY 12</span><b>☼</b></div>
          <h3 className="plan-title">Make today<br />a good one.</h3>
          <div className="plan-progress"><span>YOUR FOCUS</span><b>2 of 4 done</b><i><em /></i></div>
          <div className="plan-task done"><i>✓</i><span>Make a slow breakfast</span><b>⋯</b></div>
          <div className="plan-task"><i /><span>Send the kind email</span><b>⋯</b></div>
          <div className="plan-task"><i /><span>A little fresh air</span><b>⋯</b></div>
          <div className="plan-task"><i /><span>Close the laptop</span><b>⋯</b></div>
        </>
      );
  }
}

export default function ScreenArtwork({ idea, large = false }: Props) {
  const style = {
    "--accent": idea.accent,
    "--tint": idea.tint,
  } as CSSProperties;

  return (
    <div className={`art-stage kind-${idea.kind}${large ? " art-stage-large" : ""}`} style={style} aria-label={`Illustrative ${idea.screen} screen concept`}>
      <div className="phone-frame">
        <div className="phone-screen">
          <StatusBar />
          <div className="screen-content">
            <ScreenContent idea={idea} />
          </div>
          <div className="phone-home" aria-hidden="true" />
        </div>
      </div>
      <span className="art-sparkle sparkle-one">✳</span>
      <span className="art-sparkle sparkle-two">✦</span>
    </div>
  );
}
