/**
 * Buy-link wiring for The British Green Witch's 2027 Moon & Garden Journal.
 *
 * THIS IS THE ONLY PLACE THE AMAZON URLS ARE BUILT.
 *
 * The paperback is due to be uploaded to KDP on Sunday 6 December 2026
 * (Europe/London). Until an ASIN exists, status stays "coming" and the
 * pages show "Coming 6 December 2026" instead of an Amazon button.
 * There is no Amazon URL on the page in that state, so nothing can be
 * clicked through to a missing listing.
 *
 * When the paperback ASIN exists, do this:
 *   1. Set status to "live" and paste the ASIN into asin, below.
 *   2. Run swap_journal_asin.py (in the journal-update folder) so the
 *      schema.org JSON-LD and llms.txt pick up the same ASIN. The
 *      visible buttons update from this file alone; the script covers
 *      the metadata that crawlers read.
 *   3. Redeploy the changed files after Mark's OK, as usual.
 *
 * See CHANGE.md in the journal-update folder for the full checklist.
 */
(function () {
  var JOURNAL = {
    status: "coming", // "coming" or "live"
    releaseLabel: "Coming 6 December 2026",
    asin: "", // paperback ASIN, e.g. "B0XXXXXXXX"
    priceUK: "£9.99",
    priceUS: "$12.99"
  };

  function ukUrl() {
    return "https://www.amazon.co.uk/dp/" + JOURNAL.asin;
  }
  function usUrl() {
    return "https://www.amazon.com/dp/" + JOURNAL.asin;
  }

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  ready(function () {
    if (JOURNAL.status !== "live" || !JOURNAL.asin) {
      return;
    }
    var nodes = document.querySelectorAll("[data-journal-buy]");
    for (var i = 0; i < nodes.length; i++) {
      var root = nodes[i];
      var kind = root.getAttribute("data-journal-buy");
      if (kind === "home") {
        root.innerHTML =
          '<a class="btn" href="' + ukUrl() + '" rel="noopener">Buy on Amazon UK</a> ' +
          '<a class="btn ghost" href="/moon-garden-journal-2027.html">About this book</a>';
      } else if (kind === "page") {
        var heading = root.querySelector("h2");
        if (heading) heading.textContent = "Buy the book";
        var formats = root.querySelector(".formats");
        if (formats) {
          formats.textContent =
            "Paperback, 178 pages, 6 × 9 in. The links below go to Amazon’s own pages for this title.";
        }
        var btns = root.querySelector(".btns");
        if (btns) {
          btns.innerHTML =
            '<a class="btn" href="' + ukUrl() + '" rel="noopener">Buy: Paperback, Amazon UK</a> ' +
            '<a class="btn ghost" href="' + usUrl() + '" rel="noopener">Buy: Paperback, Amazon US</a>';
        }
      }
    }
  });
})();
