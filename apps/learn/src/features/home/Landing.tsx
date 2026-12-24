import { LESSON_1 } from "../lesson/lesson1";
import { Link } from "../../router";
import { Icon, Player } from "../studio/Sound";
import { photos } from "../studio/Studio";
import { task } from "../studio/practice";
import { readDraft } from "../lesson/session";
export function Landing() {
  const pending = Object.keys(readDraft()).length;
  return (
    <>
      <section className="cinema landing" style={{ backgroundImage: "url(" + photos.ben + ")" }}>
        <div className="story">
          <div className="kicker">Business English · B2–C1</div>
          <h1 tabIndex={-1}>
            Your English is good.
            <br />
            <em>Is it ready for the meeting?</em>
          </h1>
          <p>
            Step into a real workday. Listen to colleagues, get instant feedback on short drills and
            compare your own replies with natural examples.
          </p>
          <div className="row">
            <Link to={pending ? "/lesson?resume" : "/lesson"} className="main-cta">
              {pending ? "Resume your challenge" : "Try a free challenge"} <Icon name="arrow" />
            </Link>
            <a href="#preview">Explore the course ↓</a>
          </div>
          <span className="fine">
            About {LESSON_1.minutes} minutes · No credit card · Speak or type
          </span>
        </div>
        <div className="teaser">
          <div className="who">
            Ben Carter <span>Sales · 4:45 PM</span>
          </div>
          <Player text={task.question} label="Hear Ben’s question" />
          <Link to={import.meta.env.MODE === "ben-pilot" ? "/sample?ben" : "/sample"}>
            Try this conversation <Icon name="arrow" />
          </Link>
        </div>
      </section>
      <section id="preview" className="wrap">
        <div className="kicker">Inside Challenge 01</div>
        <h2>The delayed launch</h2>
        <p>
          It’s Wednesday in Guadalajara. Your customer expects a Monday launch. Can you explain a
          delay without losing credibility?
        </p>
        <div className="timeline">
          {[
            ["dana", "8:40 AM", "Catch a change of plans"],
            ["priya", "10:15 AM", "Know when to hold off"],
            ["marco", "12:10 PM", "Follow up with a supplier"],
            ["ben", "4:45 PM", "Push back diplomatically"],
          ].map(([key, time, text]) => (
            <div key={time}>
              <img alt="" src={photos[key!]} />
              <div>
                <small>{time}</small>
                <b>{text}</b>
              </div>
            </div>
          ))}
        </div>
        <Link to="/lesson" className="main-cta">
          Meet your colleagues <Icon name="arrow" />
        </Link>
      </section>
    </>
  );
}
export function Membership() {
  return (
    <div className="cinema intro" style={{ backgroundImage: "url(" + photos.office + ")" }}>
      <section className="story">
        <div className="kicker">Membership · Private pilot</div>
        <h1 tabIndex={-1}>Make practice a habit.</h1>
        <p>
          The pilot includes one full workday, repeatable conversations and a personal review list.
          Try the challenge again on another day to see what you remember.
        </p>
        <p>Membership is still in development. There’s no payment or sign-up during the pilot.</p>
        <div className="row">
          <Link to="/dashboard" className="main-cta">
            Go to Home <Icon name="arrow" />
          </Link>
          <a href="https://www.nyenglishteacher.com/en/book/">Book a coaching call</a>
        </div>
      </section>
    </div>
  );
}
