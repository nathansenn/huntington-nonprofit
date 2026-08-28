import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import { pageMeta, articleLd, breadcrumbLd } from "../../lib/seo";
import { posts } from "../../lib/posts";

const post = posts.find((p) => p.slug === "low-blood-sugar-crash");

export const metadata = pageMeta({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  keywords: [
    "low blood sugar",
    "hypoglycemia",
    "sugar crash",
    "reactive hypoglycemia",
    "blood sugar for kids",
  ],
});

export default function LowBloodSugarPost() {
  return (
    <>
      <JsonLd
        data={[
          articleLd({
            headline: post.title,
            description: post.description,
            path: `/blog/${post.slug}`,
            datePublished: post.datePublished,
          }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <section className="section section-tight" style={{ background: "var(--paper-soft)" }}>
        <div className="container">
          <p className="eyebrow">Blog · Easy read</p>
          <h1>The Sugar Crash: What Happens When Your Blood Sugar Drops Too Low</h1>
          <p className="lead prose">
            Ever feel shaky, sweaty, and super hungry a few hours after eating a big piece of
            cake? There&rsquo;s a reason for that. Let&rsquo;s talk about it in plain words.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2 className="mt-0">Your body runs on sugar</h2>
            <p>
              Think of your body like a car. A car needs gas to run. Your body needs a kind of
              sugar called <strong>glucose</strong>. It rides around in your blood, giving power
              to your muscles and your brain. Your brain is the biggest sugar user of all — it
              needs a steady supply all day long.
            </p>
            <p>
              Your body likes to keep blood sugar in a &ldquo;safe zone&rdquo; — not too high,
              not too low. For most people, blood sugar is getting too low when it drops below
              about 70 (doctors measure it in units called mg/dL). Doctors call low blood sugar{" "}
              <strong>hypoglycemia</strong> (say it: high-po-gly-SEE-me-uh).
            </p>

            <h2>What it feels like when you drop below the safe zone</h2>
            <p>
              When your blood sugar dips too low, your body sounds the alarm. You might feel:
            </p>
            <ul>
              <li>Shaky or wobbly</li>
              <li>Sweaty, even when it&rsquo;s not hot</li>
              <li>Dizzy or lightheaded</li>
              <li>Super hungry, like you could eat a whole pizza</li>
              <li>Grumpy or cranky for no reason</li>
              <li>Your heart beating fast</li>
              <li>Tired, foggy, or confused</li>
            </ul>
            <p>
              Why does this happen? Your brain is running out of fuel, and it does not like
              that one bit. If blood sugar keeps falling and nothing is done, a person can get
              very confused, have trouble seeing or talking, or even pass out. That&rsquo;s why
              it&rsquo;s important to listen to those early warning signs.
            </p>

            <h2>The cake trap: how a sweet treat can cause a crash</h2>
            <p>
              Here&rsquo;s the tricky part. You would think eating something super sweet, like a
              big slice of cake, would keep your blood sugar up. But sometimes it does the
              opposite. Here&rsquo;s how the trap works:
            </p>
            <ol>
              <li>
                <strong>The spike.</strong> Cake is loaded with sugar, and that sugar rushes
                into your blood really fast. Your blood sugar shoots way up, like a rocket.
              </li>
              <li>
                <strong>The cleanup crew.</strong> Your body sees all that sugar and panics a
                little. It sends out a helper called <strong>insulin</strong>, whose job is to
                move sugar out of your blood and into your cells. Because the spike was so big,
                your body sends out a LOT of insulin.
              </li>
              <li>
                <strong>The crash.</strong> Sometimes the cleanup crew works too well. It
                clears out too much sugar, and your blood sugar swings down low — sometimes
                lower than before you ate the cake. This is called a <strong>sugar crash</strong>.
              </li>
              <li>
                <strong>The empty tank.</strong> Now here&rsquo;s where it gets worse. If you
                don&rsquo;t eat anything for a long time after the cake, there&rsquo;s no new
                fuel coming in. Your blood sugar stays low, or keeps dropping. Hello, shakes,
                sweats, and grumpiness.
              </li>
            </ol>
            <p>
              So the problem isn&rsquo;t just the cake — it&rsquo;s the cake <em>plus</em> the
              long stretch of not eating afterward. A big spike, a big crash, and then nothing
              to refill the tank.
            </p>

            <h2>What to do if you feel a crash coming</h2>
            <p>
              If you feel shaky, sweaty, or dizzy, don&rsquo;t ignore it — and if you&rsquo;re a
              kid, tell an adult right away. Then refuel with something small and quick, like
              half a cup of juice or a few crackers. Wait about 15 minutes. If you still feel
              bad, have a little more. Once you feel better, eat a real snack or meal with some
              protein — like a peanut butter sandwich, cheese, or nuts. Protein helps keep your
              blood sugar steady instead of spiking again.
            </p>

            <h2>How to stay out of the trap</h2>
            <ul>
              <li>
                <strong>Don&rsquo;t eat sweets on an empty stomach.</strong> Have your cake
                with a meal, or after one. The other food slows the sugar down.
              </li>
              <li>
                <strong>Don&rsquo;t skip meals</strong> — especially after a sugary treat. Your
                body needs steady fuel, not one big rocket blast.
              </li>
              <li>
                <strong>Eat balanced snacks.</strong> Foods with protein and fiber (like nuts,
                yogurt, or fruit with peanut butter) burn slow and steady, like a campfire log
                instead of a match.
              </li>
            </ul>
            <p>
              Cake is still allowed — treats are one of life&rsquo;s joys! The trick is simple:
              enjoy your treat with real food, and don&rsquo;t leave your tank empty for hours
              afterward.
            </p>
          </div>

          <div className="callout note" style={{ marginTop: "36px" }}>
            <span className="callout-icon" aria-hidden="true">🩺</span>
            <p>
              <strong>A note for grown-ups:</strong> this post is for learning, not medical
              advice. If you or your child gets low blood sugar often, or the symptoms are
              severe, talk to a doctor. Frequent crashes can be a sign of something that needs
              a closer look — and people with diabetes should always follow the plan from
              their own care team.
            </p>
          </div>

          <p style={{ marginTop: "28px" }}>
            <Link href="/blog" className="btn btn-primary">
              &larr; Back to the blog
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
