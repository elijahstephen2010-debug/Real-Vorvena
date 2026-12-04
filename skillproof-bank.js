/* ============================================================
   VORVENA SKILLPROOF QUESTION BANK
   Every professional answers:
     - 3 CORE questions (professional judgment, same for everyone)
     - 6 ROLE-GROUP questions (scenarios from their own kind of work)
   In each question, the FIRST option is the correct one.
   The onboarding script shuffles options at runtime, so the
   correct answer is not always in the same position.
   To give one role its own questions, add an entry to ROLE_OVERRIDES.
============================================================ */
window.SkillProofBank = (function () {
  const q = (question, options) => ({ question, options });

  const core = [
    q("A client's deadline is at risk because a task is taking longer than you expected. What is the best move?", [
      "Tell the client early, explain the cause, and offer options such as a new date or a reduced scope",
      "Stay quiet and try to catch up, hoping they will not notice",
      "Deliver on time with unfinished work and say nothing",
      "Wait until the deadline passes, then explain"
    ]),
    q("The client asks for extra work that was not in the agreed scope. What should you do?", [
      "Say it is outside the agreed scope and offer to add it for an agreed extra price or timeline",
      "Do it for free so the client stays happy",
      "Refuse without explanation",
      "Do it quietly and deliver late"
    ]),
    q("After delivery you discover a mistake in your own work. What is the best response?", [
      "Tell the client straight away, fix it, and explain what you changed",
      "Hope the client does not notice",
      "Blame unclear instructions without checking",
      "Fix it silently and never mention it"
    ])
  ];

  const groups = {
    "Development & IT": [
      q("A page loads slowly in production but is fast on your laptop. What is the best first step?", [
        "Measure first (network waterfall, server timings, profiling) to find the real bottleneck",
        "Rewrite the app in a newer framework",
        "Add more servers straight away",
        "Minify every file and hope it helps"
      ]),
      q("How should user passwords be stored?", [
        "Hashed with a slow, salted algorithm such as bcrypt or Argon2",
        "Encrypted with a key kept in the same database",
        "Base64-encoded",
        "In plain text, with strict database permissions"
      ]),
      q("A deploy breaks checkout for live customers. What comes first?", [
        "Roll back or mitigate to restore checkout, then find the root cause",
        "Start debugging on the live server while customers keep failing",
        "Wait for the next planned release",
        "Disable error logging so it stops filling up"
      ]),
      q("You and a teammate changed the same lines and Git reports a merge conflict. What is the right approach?", [
        "Read both changes, confirm intent with the teammate if needed, merge them, and run the tests",
        "Always keep your version",
        "Delete the branch and start over",
        "Force-push to override their work"
      ]),
      q("An API endpoint returns a 500 error for certain inputs. What is the best fix?", [
        "Validate input on the server, return a clear 4xx error for bad input, and log the details",
        "Catch every error and always return 200 OK",
        "Rely on the front end to stop bad input",
        "Hide the error message and move on"
      ]),
      q("What is the most reliable way to prevent SQL injection?", [
        "Use parameterized queries or prepared statements",
        "Remove all quotes from user input",
        "Hide the database name",
        "Check input only in JavaScript on the page"
      ])
    ],

    "AI & Automation": [
      q("A client's chatbot invents prices that are not on their price list. What is the best fix?", [
        "Ground answers in the approved price data, restrict the bot to it, and add a hand-off for questions it cannot answer",
        "Add 'never make mistakes' to the prompt",
        "Make the bot reply more confidently",
        "Switch it off and answer everything manually"
      ]),
      q("An n8n or Zapier workflow stops silently when an API rate-limits it. What should you add?", [
        "Error handling with retries and backoff, plus an alert when it still fails",
        "A longer schedule so it runs less often",
        "Nothing, since failures are normal",
        "A second copy of the same workflow"
      ]),
      q("An AI prompt returns a different output format each run, which breaks the next step. What helps most?", [
        "Specify an exact output schema with examples, and validate the output in code before using it",
        "Ask the model nicely to be consistent",
        "Run it several times and pick the best one by eye",
        "Make the prompt as short as possible"
      ]),
      q("A client wants to paste customer personal data into a third-party AI tool. What should you do first?", [
        "Check the tool's data policy and the client's consent obligations, and minimise or anonymise the data",
        "Paste it in, since it is faster",
        "Assume AI tools never store data",
        "Send the data by email first"
      ]),
      q("How do you decide whether an AI feature is good enough to ship?", [
        "Test it on a set of realistic cases against success criteria agreed beforehand",
        "Try three impressive demos",
        "Ship it and wait for complaints",
        "Rely on the model provider's marketing claims"
      ]),
      q("A webhook sometimes fires twice and creates duplicate invoices. What is the right fix?", [
        "Make the handler idempotent, for example by checking a unique event ID before creating the invoice",
        "Delete duplicates by hand each week",
        "Ask the sender to never retry",
        "Add a delay before every invoice"
      ])
    ],

    "Data & Analytics": [
      q("Your dashboard shows revenue 15% higher than the finance team's report. What do you do?", [
        "Reconcile definitions, filters, time zones and duplicates before presenting either number",
        "Present yours, since it is more detailed",
        "Average the two numbers",
        "Hide the difference in a footnote"
      ]),
      q("A column has 30% missing values. What is the right approach?", [
        "Find out why values are missing, choose a handling method based on the cause, and document it",
        "Delete every row with a missing value",
        "Fill every gap with zero",
        "Ignore the column silently"
      ]),
      q("Average order value is distorted by a few huge orders. What should you report?", [
        "The median and the distribution, and investigate the outliers",
        "Only the mean, since it is the standard",
        "Delete the largest orders without comment",
        "Round the numbers"
      ]),
      q("Which chart best shows monthly revenue over the past two years?", [
        "A line chart",
        "A pie chart",
        "A 3D donut chart",
        "A word cloud"
      ]),
      q("An A/B test shows a 2% lift after two days with very few users. What is the right call?", [
        "Keep running until the planned sample size is reached, then test significance",
        "Declare the winner now",
        "Stop and discard the test",
        "Change the metric until it looks better"
      ]),
      q("After joining customers to orders you get more rows than there are orders. What is the most likely cause?", [
        "A one-to-many or duplicated join key, so you should check the grain of each table",
        "The database is corrupted",
        "The orders table is too small",
        "SQL adds extra rows on purpose"
      ])
    ],

    "Design & Creative": [
      q("A client says 'make it pop' and gives no other direction. What do you do?", [
        "Ask about goals, audience and references, then propose directions based on the answers",
        "Add bright colours and effects until it looks loud",
        "Wait for them to give clearer feedback",
        "Copy a competitor's design"
      ]),
      q("What makes a design handoff easy for developers?", [
        "Organized components, spacing and type specs, all states, and exportable assets",
        "One flattened image of the final screen",
        "A verbal walkthrough only",
        "Files named final_v7_REAL"
      ]),
      q("Your light grey text on a white background fails accessibility checks. What is the best fix?", [
        "Darken the text to meet the WCAG contrast ratio (4.5:1 for body text)",
        "Increase the font weight slightly and ship it",
        "Leave it, since it looks cleaner",
        "Add a drop shadow to the text"
      ]),
      q("What should you deliver so a logo works on a website, in print and as a favicon?", [
        "A vector master (SVG) plus size and colour variants",
        "One small PNG",
        "A screenshot of the logo",
        "A Word document containing the logo"
      ]),
      q("In usability testing, most users cannot find the checkout button, but the stakeholder loves the design. What do you do?", [
        "Present the findings, and iterate on the design based on the evidence",
        "Ignore the results, since the stakeholder approved it",
        "Change nothing and test with different users",
        "Make the button smaller to look cleaner"
      ]),
      q("The same campaign is needed for Instagram Stories (9:16) and a YouTube banner (16:9). What is best?", [
        "Create a version of the layout for each format",
        "Stretch one image to fit both",
        "Deliver only one format and tell them to crop it",
        "Use the same size and let the platform handle it"
      ])
    ],

    "Digital & Growth": [
      q("A Google Ads campaign spends its budget and gets many clicks but no sales. What do you check first?", [
        "Search terms report, conversion tracking and landing page relevance, then add negative keywords",
        "Double the budget",
        "Add more broad keywords",
        "Pause tracking to save money"
      ]),
      q("Organic traffic drops sharply right after a site redesign. What is the most likely first thing to check?", [
        "Redirects from old URLs, noindex or robots.txt blocking, and indexing status in Search Console",
        "Whether the new logo is too big",
        "Buy backlinks immediately",
        "Wait six months"
      ]),
      q("Email open rates fall after a large list import. What do you investigate?", [
        "List consent and quality, SPF/DKIM/DMARC setup and spam-folder placement",
        "Only the subject-line emojis",
        "Send more emails to the same list",
        "Delete the unsubscribe link"
      ]),
      q("Which metric best shows whether paid ads are profitable?", [
        "Return on ad spend or customer acquisition cost compared with customer lifetime value",
        "Impressions",
        "Likes on the ad",
        "Number of ads created"
      ]),
      q("You are asked to write copy for a product but the target audience is unclear. What do you do first?", [
        "Pin down the audience and the key benefit before drafting",
        "Write for everyone",
        "Use the longest copy possible",
        "Copy a competitor's text"
      ]),
      q("A brand post attracts angry public comments. What is the best response?", [
        "Reply promptly and professionally, move complex issues to private channels, and do not delete legitimate criticism",
        "Delete all negative comments",
        "Argue back publicly",
        "Ignore the comments completely"
      ])
    ],

    "Admin & Support": [
      q("Two people send you urgent requests at the same time. What do you do?", [
        "Clarify deadlines and impact, prioritize, and tell both people what to expect",
        "Do the one from the louder person first",
        "Do both badly at the same time",
        "Say nothing and pick randomly"
      ]),
      q("Which spreadsheet function looks up a value from another table?", [
        "XLOOKUP or VLOOKUP",
        "SUMIF",
        "CONCAT",
        "ROUND"
      ]),
      q("A customer is angry that their refund is late. What is the best reply?", [
        "Acknowledge the problem, check the facts, give a clear next step and timeline, and escalate if needed",
        "Tell them refunds always take time",
        "Ask them to stop contacting you",
        "Promise it will arrive tomorrow without checking"
      ]),
      q("You accidentally email a client's confidential file to the wrong person. What do you do?", [
        "Report it immediately, ask the recipient to delete it, and follow your data policy",
        "Hope the recipient ignores it",
        "Delete it from your sent folder",
        "Wait to see if anyone complains"
      ]),
      q("A bank statement and the ledger differ by a small amount. What is the right approach?", [
        "Reconcile transaction by transaction until you find the cause",
        "Post the difference to 'miscellaneous' so it balances",
        "Ignore it because it is small",
        "Adjust the bank statement"
      ]),
      q("While entering 500 records you notice duplicates in the source data. What do you do?", [
        "Flag them and confirm the rules for handling duplicates before removing anything",
        "Silently delete them",
        "Enter all of them without comment",
        "Stop work and say nothing"
      ])
    ]
  };

  // Optional: give one specific role its own six questions. Key = the role's option value.
  const ROLE_OVERRIDES = {
    // "seo-specialist": [ q("...", ["correct", "wrong", "wrong", "wrong"]), ... ],
  };

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Build the test for one role: shared core + role questions, with options shuffled.
  function build(roleValue, groupLabel) {
    const roleQuestions = ROLE_OVERRIDES[roleValue] || groups[groupLabel] || [];
    return core.concat(roleQuestions).map((item) => {
      const correctText = item.options[0];
      const options = shuffle(item.options);
      return {
        question: item.question,
        options,
        answer: options.indexOf(correctText)
      };
    });
  }

  return { build, coreCount: core.length };
})();
